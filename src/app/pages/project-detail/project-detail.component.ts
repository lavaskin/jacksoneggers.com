import { Component, computed, inject, signal, HostListener } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import projectsData from '../../data/projects.data';
import experiencesData from '../../data/experience.data';
import Project from '../../models/project.model';
import Experience from '../../models/experience.model';
import { ChipComponent } from '../../components/chip/chip.component';
import { ModalComponent } from '../../components/modal/modal.component';

@Component({
	selector: 'app-project-detail',
	templateUrl: './project-detail.component.html',
	styleUrls: ['./project-detail.component.css'],
	imports: [RouterLink, ChipComponent, ModalComponent],
})
export class ProjectDetailComponent {
	private readonly _route = inject(ActivatedRoute);
	private readonly _router = inject(Router);

	public readonly project = signal<Project | null>(null);
	public readonly activeImage = signal(0);
	public readonly showModal = signal(false);

	public readonly experience = computed<Experience | null>(() => {
		const p = this.project();
		if (!p || p.relevantExperience === undefined) return null;
		return experiencesData.find((e) => e.id === p.relevantExperience) ?? null;
	});

	public readonly neighbors = computed(() => {
		const p = this.project();
		if (!p) return { prev: null as Project | null, next: null as Project | null };
		const idx = projectsData.findIndex((item) => item.id === p.id);
		if (idx === -1) return { prev: null, next: null };
		return {
			prev: idx > 0 ? projectsData[idx - 1] : null,
			next: idx < projectsData.length - 1 ? projectsData[idx + 1] : null,
		};
	});

	public readonly relatedProjects = computed<Project[]>(() => {
		const current = this.project();
		if (!current) return [];
		const currentSkills = new Set(current.skills);

		return projectsData
			.filter((p) => p.id !== current.id)
			.map((candidate) => {
				let score = 0;
				if (candidate.relevantExperience === current.relevantExperience) score += 2;
				for (const s of candidate.skills) {
					if (currentSkills.has(s)) score += 1;
				}
				return { candidate, score };
			})
			.filter((entry) => entry.score > 0)
			.sort((a, b) => b.score - a.score)
			.slice(0, 3)
			.map((entry) => entry.candidate);
	});

	constructor() {
		this._route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
			const raw = params.get('slug') ?? '';
			let found = projectsData.find((p) => p.slug === raw);

			// Backwards-compatible support for legacy numeric project IDs (/projects/9)
			if (!found && raw !== '' && !isNaN(Number(raw))) {
				found = projectsData.find((p) => p.id === Number(raw));
				if (found) {
					this._router.navigate(['/projects', found.slug], { replaceUrl: true });
				}
			}

			this.project.set(found ?? null);
			this.activeImage.set(0);
			this.showModal.set(false);
		});
	}

	@HostListener('window:keydown', ['$event'])
	public onKeydown(event: KeyboardEvent): void {
		if (!this.showModal()) return;
		if (event.key === 'ArrowRight') {
			this.nextImage();
		} else if (event.key === 'ArrowLeft') {
			this.prevImage();
		}
	}

	public prevImage(): void {
		const imgs = this.project()?.images ?? [];
		if (imgs.length <= 1) return;
		this.activeImage.update((i) => (i === 0 ? imgs.length - 1 : i - 1));
	}

	public nextImage(): void {
		const imgs = this.project()?.images ?? [];
		if (imgs.length <= 1) return;
		this.activeImage.update((i) => (i === imgs.length - 1 ? 0 : i + 1));
	}
}
