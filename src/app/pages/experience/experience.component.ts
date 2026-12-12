import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ExperienceItemComponent } from '../../components/experience-item/experience-item.component';
import { IconComponent } from '../../components/icon/icon.component';
import { CONTACT } from '../../data/contact';
import experiences from '../../data/experience.data';
import { PageMetaService } from '../../services/page-meta.service';

@Component({
	selector: 'app-experience-page',
	templateUrl: './experience.component.html',
	styleUrls: ['./experience.component.css'],
	imports: [ExperienceItemComponent, IconComponent],
})
export class ExperienceComponent {
	public readonly experiences = experiences;
	public readonly contact = CONTACT;

	/** The entry linked to with /experience#id; the router scrolls to it */
	public readonly highlighted = toSignal(inject(ActivatedRoute).fragment);

	constructor() {
		inject(PageMetaService).set({
			title: 'Experience',
			description: 'Where Jackson Eggers has worked, what he did there and the projects that came out of it.',
			path: '/experience',
		});
	}
}
