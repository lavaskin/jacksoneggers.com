import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { IconComponent } from '../../components/icon/icon.component';
import { LightboxComponent } from '../../components/lightbox/lightbox.component';
import { ProjectComponent } from '../../components/project/project.component';
import { CONTACT } from '../../data/contact';
import experiences from '../../data/experience.data';
import { findExperience } from '../../data/lookup';
import projects from '../../data/projects.data';
import { SKILL_CATEGORY_MAP, SkillCategory, SkillEnum } from '../../models/enums/skills.enum';
import Experience, { ExperienceId } from '../../models/experience.model';
import Project from '../../models/project.model';
import { PageMetaService } from '../../services/page-meta.service';

interface SkillGroup {
	category: SkillCategory;
	skills: SkillEnum[];
}

const SKILL_VALUES = new Set<string>(Object.values(SkillEnum));

@Component({
	selector: 'app-projects',
	templateUrl: './projects.component.html',
	styleUrls: ['./projects.component.css'],
	imports: [ProjectComponent, LightboxComponent, IconComponent],
})
export class ProjectsComponent {
	private readonly _route = inject(ActivatedRoute);
	private readonly _router = inject(Router);

	public readonly allProjects = projects;
	public readonly experiences = experiences;
	public readonly contact = CONTACT;
	public readonly skillGroups = buildSkillGroups(projects);

	public readonly selectedExperience = signal<ExperienceId | null>(null);
	public readonly selectedSkills = signal<ReadonlySet<SkillEnum>>(new Set());
	public readonly searchQuery = signal('');
	public readonly showSkills = signal(false);

	public readonly lightboxProject = signal<Project | null>(null);
	public readonly lightboxIndex = signal(0);
	public readonly lightboxOpen = signal(false);

	private readonly _query = computed(() => this.searchQuery().trim().toLowerCase());

	/** Projects matching the search and skills, before the role filter: drives the role counts */
	private readonly _matchingSearchAndSkills = computed(() =>
		this.allProjects.filter(
			(p) => matchesSearch(p, this._query()) && matchesSkills(p, this.selectedSkills())
		)
	);

	public readonly allCount = computed(() => this._matchingSearchAndSkills().length);

	public readonly filteredProjects = computed(() => {
		const exp = this.selectedExperience();
		return this._matchingSearchAndSkills().filter((p) => exp === null || p.experience === exp);
	});

	public readonly experienceCounts = computed(() => {
		const counts = new Map<ExperienceId, number>();
		for (const p of this._matchingSearchAndSkills()) {
			counts.set(p.experience, (counts.get(p.experience) ?? 0) + 1);
		}
		return counts;
	});

	/** For each skill, how many projects there'd be with that skill added to the filters */
	public readonly skillCounts = computed(() => {
		const counts = new Map<SkillEnum, number>();
		for (const p of this.filteredProjects()) {
			for (const s of p.skills) {
				counts.set(s, (counts.get(s) ?? 0) + 1);
			}
		}
		return counts;
	});

	public readonly selectedExperienceObj = computed<Experience | null>(
		() => this.experiences.find((e) => e.id === this.selectedExperience()) ?? null
	);

	public readonly hasActiveFilters = computed(
		() => this.selectedExperience() !== null || this.selectedSkills().size > 0 || this._query().length > 0
	);

	constructor() {
		inject(PageMetaService).set({
			title: 'Projects',
			description: 'Projects Jackson Eggers has built at work and on his own, from healthcare and streaming platforms to self-hosted apps and developer tools.',
			path: '/projects',
		});

		this._route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
			this.selectedExperience.set(findExperience(params.get('exp') ?? '')?.id ?? null);

			const skills = (params.get('skills') ?? '')
				.split(',')
				.map((s) => s.trim())
				.filter((s): s is SkillEnum => SKILL_VALUES.has(s));
			this.selectedSkills.set(new Set(skills));

			// The URL holds the trimmed query; don't overwrite what's being typed (like a trailing space)
			const q = params.get('q') ?? '';
			if (q !== this.searchQuery().trim()) {
				this.searchQuery.set(q);
			}
		});
	}

	public selectExperience(id: ExperienceId | null): void {
		this.selectedExperience.set(this.selectedExperience() === id ? null : id);
		this._syncUrl();
	}

	public toggleSkill(skill: SkillEnum): void {
		const next = new Set(this.selectedSkills());
		if (next.has(skill)) {
			next.delete(skill);
		} else {
			next.add(skill);
		}
		this.selectedSkills.set(next);
		this._syncUrl();
	}

	public onSearchInput(event: Event): void {
		this.searchQuery.set((event.target as HTMLInputElement).value);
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
		this._syncUrl();
	}

	public openImage(project: Project, index: number): void {
		this.lightboxProject.set(project);
		this.lightboxIndex.set(index);
		this.lightboxOpen.set(true);
	}

	private _syncUrl(): void {
		const exp = this.selectedExperience();
		const skills = Array.from(this.selectedSkills());
		const q = this.searchQuery().trim();

		this._router.navigate([], {
			relativeTo: this._route,
			queryParams: {
				exp: exp ?? null,
				skills: skills.length > 0 ? skills.join(',') : null,
				q: q.length > 0 ? q : null,
			},
			replaceUrl: true,
			// Filtering shouldn't jump the page back to the top
			scroll: 'manual',
		});
	}
}

function matchesSearch(p: Project, query: string): boolean {
	if (!query) return true;
	const haystack = `${p.title} ${p.tagline} ${p.description} ${p.skills.join(' ')} ${p.category} ${p.year}`;
	return haystack.toLowerCase().includes(query);
}

/** A project matches when it uses every selected skill */
function matchesSkills(p: Project, skills: ReadonlySet<SkillEnum>): boolean {
	for (const s of skills) {
		if (!p.skills.includes(s)) return false;
	}
	return true;
}

/** Skills used by at least one project, grouped by category, most-used first */
function buildSkillGroups(all: Project[]): SkillGroup[] {
	const usage = new Map<SkillEnum, number>();
	for (const p of all) {
		for (const s of p.skills) {
			usage.set(s, (usage.get(s) ?? 0) + 1);
		}
	}

	const order: SkillCategory[] = ['Languages', 'Frameworks & UI', 'Backend & Tooling'];
	return order.map((category) => ({
		category,
		skills: Array.from(usage.keys())
			.filter((s) => SKILL_CATEGORY_MAP[s] === category)
			.sort((a, b) => (usage.get(b) ?? 0) - (usage.get(a) ?? 0) || a.localeCompare(b)),
	}));
}
