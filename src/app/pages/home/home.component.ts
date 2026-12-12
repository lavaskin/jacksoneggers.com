import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import experienceData from '../../data/experience.data';
import projectsData from '../../data/projects.data';
import { ExperienceIdEnum } from '../../models/enums/experience.enum';
import { ProjectIdEnum } from '../../models/enums/projects.enum';
import { SkillEnum } from '../../models/enums/skills.enum';
import Experience from '../../models/experience.model';
import Project from '../../models/project.model';
import { TitleCardComponent } from '../../components/title-card/title-card.component';
import { ChipComponent } from '../../components/chip/chip.component';

interface StatTile {
	value: string;
	label: string;
	sub: string;
	route: string;
	queryParams?: Record<string, string>;
}

@Component({
	selector: 'app-home',
	templateUrl: './home.component.html',
	styleUrls: ['./home.component.css'],
	imports: [TitleCardComponent, ChipComponent, RouterLink],
})
export class HomeComponent {
	public readonly recentExperience: Experience =
		experienceData.find((e) => e.id === ExperienceIdEnum.OfficeAlly) ?? experienceData[0];

	public readonly featuredProjects: Project[] = [
		projectsData.find((p) => p.id === ProjectIdEnum.ServiceCenter) ?? projectsData[0],
		projectsData.find((p) => p.id === ProjectIdEnum.MentorRouletteTracker) ?? projectsData[1],
		projectsData.find((p) => p.id === ProjectIdEnum.Guapish) ?? projectsData[2],
	];

	public readonly quickSkills: SkillEnum[] = [
		SkillEnum.Angular,
		SkillEnum.Dotnet,
		SkillEnum.TypeScript,
		SkillEnum.CSharp,
		SkillEnum.SQL,
		SkillEnum.Kubernetes,
		SkillEnum.TailwindCSS,
		SkillEnum.Firebase,
		SkillEnum.Python,
		SkillEnum.FFmpeg,
	];

	public readonly stats: StatTile[] = [
		{
			value: String(projectsData.length).padStart(2, '0'),
			label: 'PROJECTS',
			sub: 'Filter by stack & role',
			route: '/projects',
		},
		{
			value: String(
				projectsData.filter((p) => p.relevantExperience === ExperienceIdEnum.Freelance).length
			).padStart(2, '0'),
			label: 'SOLO BUILDS',
			sub: 'Apps, APIs & CLI tools',
			route: '/projects',
			queryParams: { exp: String(ExperienceIdEnum.Freelance) },
		},
		{
			value: '04+',
			label: 'YEARS PRO',
			sub: 'Enterprise to indie',
			route: '/experience',
		},
		{
			value: String(new Set(projectsData.flatMap((p) => p.skills)).size).padStart(2, '0'),
			label: 'TECH STACKS',
			sub: 'Interactive skill matrix',
			route: '/projects',
		},
	];

	public getExperienceName(id?: ExperienceIdEnum): string {
		if (id === undefined) return '';
		return experienceData.find((e) => e.id === id)?.shortName ?? '';
	}
}
