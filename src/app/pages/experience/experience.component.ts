import { Component, AfterViewInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import experiencesData from '../../data/experience.data';
import { ExperienceItemComponent } from '../../components/experience-item/experience-item.component';

@Component({
	selector: 'app-experience-page',
	templateUrl: './experience.component.html',
	styleUrls: ['./experience.component.css'],
	imports: [ExperienceItemComponent],
})
export class ExperienceComponent implements AfterViewInit {
	public readonly experiences = experiencesData;
	public readonly highlightedExperience = signal<number | undefined>(undefined);

	private readonly _route = inject(ActivatedRoute);

	constructor() {
		this._route.paramMap.pipe(takeUntilDestroyed()).subscribe((params) => {
			const eid = params.get('id');
			if (eid === null || isNaN(parseInt(eid, 10))) {
				this.highlightedExperience.set(undefined);
				return;
			}
			this.highlightedExperience.set(parseInt(eid, 10));
		});
	}

	ngAfterViewInit(): void {
		const eid = this._route.snapshot.paramMap.get('id');
		if (eid !== null && !isNaN(parseInt(eid, 10))) {
			setTimeout(() => {
				const element = document.getElementById(`e${eid}`);
				if (element) element.scrollIntoView({ behavior: 'smooth', block: 'center' });
			});
		}
	}
}
