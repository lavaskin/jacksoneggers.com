import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getExperience } from '../../data/lookup';
import { SkillEnum } from '../../models/enums/skills.enum';
import { ExperienceId } from '../../models/experience.model';
import Project from '../../models/project.model';
import { IconComponent } from '../icon/icon.component';

@Component({
	selector: 'app-project',
	templateUrl: './project.component.html',
	styleUrls: ['./project.component.css'],
	imports: [RouterLink, IconComponent],
})
export class ProjectComponent {
	public readonly project = input.required<Project>();
	public readonly activeSkills = input<ReadonlySet<SkillEnum>>(new Set());

	public readonly skillClick = output<SkillEnum>();
	public readonly experienceClick = output<ExperienceId>();
	public readonly imageClick = output<number>();

	public readonly experience = computed(() => getExperience(this.project().experience));
}
