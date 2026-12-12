import { Component, computed, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { IconComponent } from '../../components/icon/icon.component';
import { LightboxComponent } from '../../components/lightbox/lightbox.component';
import { findProject, getExperience } from '../../data/lookup';
import projects from '../../data/projects.data';
import Project from '../../models/project.model';

@Component({
	selector: 'app-project-detail',
	templateUrl: './project-detail.component.html',
	styleUrls: ['./project-detail.component.css'],
	imports: [RouterLink, IconComponent, LightboxComponent],
})
export class ProjectDetailComponent {
	private readonly _slug = toSignal(inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('slug') ?? '')), {
		initialValue: '',
	});

	public readonly project = computed(() => findProject(this._slug()) ?? null);

	// Both reset when moving to another project
	public readonly activeImage = linkedSignal({ source: this.project, computation: () => 0 });
	public readonly showLightbox = linkedSignal({ source: this.project, computation: () => false });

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
}
