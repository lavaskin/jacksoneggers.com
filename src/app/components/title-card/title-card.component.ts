import { Component, signal } from '@angular/core';
import Link from '../../models/link.model';

@Component({
	selector: 'app-title-card',
	templateUrl: './title-card.component.html',
	styleUrls: ['./title-card.component.css'],
})
export class TitleCardComponent {
	public readonly crtFilter = signal(true);

	public readonly links: Link[] = [
		{
			href: 'https://github.com/lavaskin',
			title: 'GitHub',
			icon: 'fab fa-github',
		},
		{
			href: 'https://linkedin.com/in/eggersja',
			title: 'LinkedIn',
			icon: 'fab fa-linkedin',
		},
		{
			href: 'assets/resume.pdf',
			title: 'Resume',
			icon: 'fas fa-file-pdf',
		},
	];

	public readonly contacts: Link[] = [
		{
			href: 'mailto:me@jacksoneggers.com',
			title: 'Email',
			icon: 'fas fa-envelope',
		},
		{
			href: 'tel:5412502958',
			title: 'Phone',
			icon: 'fas fa-phone',
		},
	];

	public toggleFilter(): void {
		this.crtFilter.update((v) => !v);
	}
}
