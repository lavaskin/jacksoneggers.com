import { Component, input, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import Experience from '../../models/experience.model';
import Project from '../../models/project.model';
import projectsData from '../../data/projects.data';
import { ChipComponent } from '../chip/chip.component';

@Component({
	selector: 'app-experience-item',
	templateUrl: './experience-item.component.html',
	styleUrls: ['./experience-item.component.css'],
	imports: [ChipComponent, RouterLink],
})
export class ExperienceItemComponent implements AfterViewInit {
	public experience = input.required<Experience>();
	public highlighted = input(false);
	public extraLink = input<string>();

	ngAfterViewInit(): void {
		if (this.highlighted()) {
			setTimeout(() => {
				const element = document.getElementById(`e${this.experience().id}`);
				if (element) element.scrollIntoView({ behavior: 'smooth', block: 'center' });
			});
		}
	}

	public getLinkedProjects(): Project[] {
		const ids = this.experience().relevantProjects ?? [];
		return ids
			.map((id) => projectsData.find((p) => p.id === id))
			.filter((p): p is Project => p !== undefined);
	}
}
