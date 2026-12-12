import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { IconComponent } from '../../components/icon/icon.component';
import { LightboxComponent } from '../../components/lightbox/lightbox.component';
import { findProject, getExperience } from '../../data/lookup';
import projects from '../../data/projects.data';
import Project from '../../models/project.model';
import { PageMetaService } from '../../services/page-meta.service';

@Component({
	selector: 'app-project-detail',
	templateUrl: './project-detail.component.html',
	styleUrls: ['./project-detail.component.css'],
	imports: [RouterLink, IconComponent, LightboxComponent],
})
export class ProjectDetailComponent {
	private readonly _router = inject(Router);
	private readonly _pageMeta = inject(PageMetaService);

	private readonly _slug = toSignal(inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('slug') ?? '')), {
		initialValue: '',
	});

	public readonly project = computed(() => findProject(this._slug()) ?? null);
	public readonly activeImage = signal(0);
	public readonly showLightbox = signal(false);

	public readonly experience = computed(() => {
		const p = this.project();
		return p ? getExperience(p.experience) : null;
	});

	public readonly neighbors = computed(() => {
		const p = this.project();
		const idx = p ? projects.indexOf(p) : -1;
		return {
			prev: idx > 0 ? projects[idx - 1] : null,
			next: idx >= 0 && idx < projects.length - 1 ? projects[idx + 1] : null,
		};
	});

	/** Up to three projects sharing the most skills, with a bonus for the same role */
	public readonly relatedProjects = computed<Project[]>(() => {
		const current = this.project();
		if (!current) return [];
		const currentSkills = new Set(current.skills);

		return projects
			.filter((p) => p !== current)
			.map((candidate) => ({
				candidate,
				score:
					(candidate.experience === current.experience ? 2 : 0) +
					candidate.skills.filter((s) => currentSkills.has(s)).length,
			}))
			.filter((entry) => entry.score > 0)
			.sort((a, b) => b.score - a.score)
			.slice(0, 3)
			.map((entry) => entry.candidate);
	});

	constructor() {
		effect(() => {
			const p = this.project();
			this.activeImage.set(0);
			this.showLightbox.set(false);

			if (!p) {
				this._pageMeta.set({
					title: 'Project not found',
					description: "There's no project at this address.",
					path: `/projects/${this._slug()}`,
				});
				return;
			}

			// Old links used numeric ids (/projects/9)
			if (p.id !== this._slug()) {
				this._router.navigate(['/projects', p.id], { replaceUrl: true });
				return;
			}

			this._pageMeta.set({ title: p.title, description: p.tagline, path: `/projects/${p.id}` });
		});
	}
}
