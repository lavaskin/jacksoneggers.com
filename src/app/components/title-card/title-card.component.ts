import { Component } from '@angular/core';
import { CONTACT } from '../../data/contact';
import experiences from '../../data/experience.data';
import { KEY_SKILLS } from '../../data/skills';
import { IconComponent } from '../icon/icon.component';

@Component({
	selector: 'app-title-card',
	templateUrl: './title-card.component.html',
	styleUrls: ['./title-card.component.css'],
	imports: [IconComponent],
})
export class TitleCardComponent {
	public readonly contact = CONTACT;
	public readonly currentJob = experiences.find((e) => e.kind === 'job' && e.end === null);
	public readonly stack = KEY_SKILLS.slice(0, 6);
}
