import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projectsFor } from '../../data/lookup';
import Experience from '../../models/experience.model';
import { formatDuration, formatRange } from '../../utils/dates';
import { IconComponent } from '../icon/icon.component';

@Component({
	selector: 'app-experience-item',
	templateUrl: './experience-item.component.html',
	styleUrls: ['./experience-item.component.css'],
	imports: [RouterLink, IconComponent],
})
export class ExperienceItemComponent {
	public readonly experience = input.required<Experience>();
	public readonly highlighted = input(false);

	public readonly projects = computed(() => projectsFor(this.experience().id));
	public readonly dates = computed(() => formatRange(this.experience().start, this.experience().end));
	public readonly duration = computed(() => formatDuration(this.experience().start, this.experience().end));
}
