import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import projectsData from '../../data/projects.data';
import experiencesData from '../../data/experience.data';
import { ExperienceIdEnum } from '../../models/enums/experience.enum';
import { SKILL_CATEGORY_MAP, SkillCategory, SkillEnum } from '../../models/enums/skills.enum';
import Project from '../../models/project.model';
import { ProjectComponent } from '../../components/project/project.component';

interface SkillGroup {
	category: SkillCategory;
	skills: SkillEnum[];
}

@Component({
	selector: 'app-projects',
	templateUrl: './projects.component.html',
	styleUrls: ['./projects.component.css'],
	imports: [ProjectComponent],
})
export class ProjectsComponent {
	public readonly allProjects = projectsData;
	public readonly experiences = experiencesData;

	public readonly selectedExperience = signal<ExperienceIdEnum | null>(null);
	public readonly selectedSkills = signal<Set<SkillEnum>>(new Set());
	public readonly matchMode = signal<'any' | 'all'>('any');
	public readonly searchQuery = signal('');
	public readonly viewMode = signal<'grid' | 'list'>('grid');
	public readonly showSkillMatrix = signal(typeof window === 'undefined' ? true : window.innerWidth > 768);

	private readonly _route = inject(ActivatedRoute);
	private readonly _router = inject(Router);

	public readonly skillGroups: SkillGroup[] = this._buildSkillGroups();

	public readonly activeSkillCount = computed(() => this.selectedSkills().size);

	public readonly hasActiveFilters = computed(
		() =>
			this.selectedExperience() !== null ||
			this.selectedSkills().size > 0 ||
			this.searchQuery().trim().length > 0
	);

	/** Projects matching the current search + skill filters (used to compute Experience tab counts) */
	private readonly _projectsMatchingSkillsAndSearch = computed(() => {
		const skills = this.selectedSkills();
		const mode = this.matchMode();
		const q = this.searchQuery().trim().toLowerCase();

		return this.allProjects.filter((p) => {
			if (!this._matchesSearch(p, q)) return false;
			return this._matchesSkills(p, skills, mode);
		});
	});

	/** Projects matching the current experience + search filters (used to light up relevant skills) */
	private readonly _projectsMatchingExperienceAndSearch = computed(() => {
		const exp = this.selectedExperience();
		const q = this.searchQuery().trim().toLowerCase();

		return this.allProjects.filter((p) => {
			if (exp !== null && p.relevantExperience !== exp) return false;
			return this._matchesSearch(p, q);
		});
	});

	/** Count of all roles matching current skill + search filters (for the ALL ROLES node) */
	public readonly allRolesCount = computed(() => this._projectsMatchingSkillsAndSearch().length);

	/** Final visible projects list */
	public readonly filteredProjects = computed(() => {
		const exp = this.selectedExperience();
		return this._projectsMatchingSkillsAndSearch().filter(
			(p) => exp === null || p.relevantExperience === exp
		);
	});

	/** Map of ExperienceId -> count of projects matching current skill/search filters */
	public readonly experienceCounts = computed(() => {
		const map = new Map<ExperienceIdEnum, number>();
		for (const exp of this.experiences) {
			map.set(exp.id, 0);
		}
		for (const p of this._projectsMatchingSkillsAndSearch()) {
			if (p.relevantExperience !== undefined) {
				map.set(p.relevantExperience, (map.get(p.relevantExperience) ?? 0) + 1);
			}
		}
		return map;
	});

	/** Map of Skill -> count of projects in current Experience + Search slice */
	public readonly skillCounts = computed(() => {
		const map = new Map<SkillEnum, number>();
		const pool = this._projectsMatchingExperienceAndSearch();
		const active = this.selectedSkills();
		const mode = this.matchMode();

		for (const p of pool) {
			// In AND mode, show how many projects would remain if this skill is also active
			if (mode === 'all' && active.size > 0) {
				let matchesAllSelected = true;
				for (const s of active) {
					if (!p.skills.includes(s)) {
						matchesAllSelected = false;
						break;
					}
				}
				if (!matchesAllSelected) continue;
			}
			for (const s of p.skills) {
				map.set(s, (map.get(s) ?? 0) + 1);
			}
		}
		return map;
	});

	public readonly selectedExperienceObj = computed(() => {
		const exp = this.selectedExperience();
		if (exp === null) return null;
		return this.experiences.find((e) => e.id === exp) ?? null;
	});

	constructor() {
		this._route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
			const expParam = params.get('exp');
			if (expParam !== null && !isNaN(Number(expParam))) {
				const parsed = Number(expParam) as ExperienceIdEnum;
				if (this.experiences.some((e) => e.id === parsed)) {
					this.selectedExperience.set(parsed);
				}
			} else if (expParam === null) {
				this.selectedExperience.set(null);
			}

			const skillsParam = params.get('skills');
			if (skillsParam) {
				const validValues = new Set<string>(Object.values(SkillEnum));
				const parsedSkills = skillsParam
					.split(',')
					.map((s) => s.trim())
					.filter((s): s is SkillEnum => validValues.has(s));
				this.selectedSkills.set(new Set(parsedSkills));
			} else {
				this.selectedSkills.set(new Set());
			}

			const modeParam = params.get('mode');
			if (modeParam === 'all' || modeParam === 'any') {
				this.matchMode.set(modeParam);
			}

			const qParam = params.get('q');
			this.searchQuery.set(qParam ?? '');
		});
	}

	public selectExperience(id: ExperienceIdEnum | null): void {
		const next = this.selectedExperience() === id ? null : id;
		this.selectedExperience.set(next);
		this._syncUrl();
	}

	public toggleSkill(skill: SkillEnum): void {
		this.selectedSkills.update((prev) => {
			const next = new Set(prev);
			if (next.has(skill)) {
				next.delete(skill);
			} else {
				next.add(skill);
			}
			return next;
		});
		this._syncUrl();
	}

	public setMatchMode(mode: 'any' | 'all'): void {
		this.matchMode.set(mode);
		this._syncUrl();
	}

	public onSearchInput(event: Event): void {
		const value = (event.target as HTMLInputElement).value;
		this.searchQuery.set(value);
		this._syncUrl();
	}

	public clearSearch(): void {
		this.searchQuery.set('');
		this._syncUrl();
	}

	public clearAllFilters(): void {
		this.selectedExperience.set(null);
		this.selectedSkills.set(new Set());
		this.searchQuery.set('');
		this.matchMode.set('any');
		this._syncUrl();
	}

	public getExperienceCount(id: ExperienceIdEnum): number {
		return this.experienceCounts().get(id) ?? 0;
	}

	public getSkillCount(skill: SkillEnum): number {
		return this.skillCounts().get(skill) ?? 0;
	}

	public isSkillSelected(skill: SkillEnum): boolean {
		return this.selectedSkills().has(skill);
	}

	public selectedSkillsArray(): SkillEnum[] {
		return Array.from(this.selectedSkills());
	}

	private _matchesSearch(p: Project, q: string): boolean {
		if (!q) return true;
		const haystack = `${p.title} ${p.tagline} ${p.description} ${p.skills.join(' ')} ${p.category} ${p.year}`.toLowerCase();
		return haystack.includes(q);
	}

	private _matchesSkills(p: Project, skills: Set<SkillEnum>, mode: 'any' | 'all'): boolean {
		if (skills.size === 0) return true;
		if (mode === 'all') {
			for (const s of skills) {
				if (!p.skills.includes(s)) return false;
			}
			return true;
		}
		for (const s of skills) {
			if (p.skills.includes(s)) return true;
		}
		return false;
	}

	private _buildSkillGroups(): SkillGroup[] {
		const counts = new Map<SkillEnum, number>();
		for (const p of this.allProjects) {
			for (const s of p.skills) {
				counts.set(s, (counts.get(s) ?? 0) + 1);
			}
		}

		const order: SkillCategory[] = ['Languages', 'Frameworks & UI', 'Backend & Tooling'];
		return order.map((category) => {
			const skills = Array.from(counts.keys())
				.filter((s) => SKILL_CATEGORY_MAP[s] === category)
				.sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0) || a.localeCompare(b));
			return { category, skills };
		});
	}

	private _syncUrl(): void {
		const exp = this.selectedExperience();
		const skills = Array.from(this.selectedSkills());
		const q = this.searchQuery().trim();
		const mode = this.matchMode();

		this._router.navigate([], {
			relativeTo: this._route,
			queryParams: {
				exp: exp !== null ? String(exp) : null,
				skills: skills.length > 0 ? skills.join(',') : null,
				q: q.length > 0 ? q : null,
				mode: skills.length > 1 ? mode : null,
			},
			replaceUrl: true,
		});
	}
}
