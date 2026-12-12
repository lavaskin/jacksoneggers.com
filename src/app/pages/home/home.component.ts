import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../components/icon/icon.component';
import { TitleCardComponent } from '../../components/title-card/title-card.component';
import { CONTACT } from '../../data/contact';
import experiences from '../../data/experience.data';
import { getExperience } from '../../data/lookup';
import projects from '../../data/projects.data';
import { KEY_SKILLS } from '../../data/skills';
import Project from '../../models/project.model';
import { formatRange, monthsBetween } from '../../utils/dates';

interface StatTile {
	value: string;
	label: string;
	sub: string;
	link: string[];
}

const jobs = experiences.filter((e) => e.kind === 'job');
const firstJobStart = jobs.map((e) => e.start).sort()[0];

@Component({
	selector: 'app-home',
	templateUrl: './home.component.html',
	styleUrls: ['./home.component.css'],
	imports: [TitleCardComponent, RouterLink, IconComponent],
})
export class HomeComponent {
	public readonly contact = CONTACT;
	public readonly featuredProjects: Project[] = projects.filter((p) => p.featured);
	public readonly maxCardSkills = 4;

	public readonly experienceRows = experiences.map((e) => ({
		id: e.id,
		place: e.place,
		position: e.position,
		dates: formatRange(e),
	}));

	public readonly keySkills = KEY_SKILLS;
	public readonly projectCount = projects.length;

	public readonly stats: StatTile[] = [
		{
			value: `${Math.floor(monthsBetween({ start: firstJobStart, end: null }) / 12)}+`,
			label: 'Years professional',
			sub: jobs.map((e) => e.shortName).join(', '),
			link: ['/experience'],
		},
		{
			value: '80,000+',
			label: 'Healthcare orgs',
			sub: 'Use Service Center, which I build',
			link: ['/projects', 'service-center'],
		},
		{
			value: '1M+',
			label: 'Monthly viewers',
			sub: 'Watch on the CatholicTV apps I built',
			link: ['/projects', 'catholictv'],
		},
		{
			value: String(this.projectCount),
			label: 'Projects',
			sub: 'At work and on my own',
			link: ['/projects'],
		},
	];

	public experienceName(project: Project): string {
		return getExperience(project.experience).shortName;
	}
}
