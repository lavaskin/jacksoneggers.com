import { Component, input, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import Project from '../../models/project.model';
import { ExperienceIdEnum } from '../../models/enums/experience.enum';
import { SkillEnum } from '../../models/enums/skills.enum';
import experiencesData from '../../data/experience.data';
import { ChipComponent } from '../chip/chip.component';
import { ModalComponent } from '../modal/modal.component';

@Component({
	selector: 'app-project',
	templateUrl: './project.component.html',
	styleUrls: ['./project.component.css'],
	imports: [ChipComponent, ModalComponent, RouterLink],
})
export class ProjectComponent {
	public project = input.required<Project>();
	public highlighted = input(false);
	public activeSkills = input<ReadonlySet<SkillEnum>>(new Set());
	public compact = input(false);

	public skillClick = output<SkillEnum>();
	public experienceClick = output<ExperienceIdEnum>();

	public showModal = signal(false);
	public modalImage = signal(0);

	public getExperienceName(): string {
		const expId = this.project().relevantExperience;
		if (expId === undefined) return '';
		return experiencesData.find((e) => e.id === expId)?.shortName ?? '';
	}

	public isSkillActive(skill: SkillEnum): boolean {
		return this.activeSkills().has(skill);
	}

	public onSkillTap(skill: SkillEnum): void {
		this.skillClick.emit(skill);
	}

	public onExperienceTap(): void {
		const expId = this.project().relevantExperience;
		if (expId !== undefined) {
			this.experienceClick.emit(expId);
		}
	}

	public openImage(index: number): void {
		this.modalImage.set(index);
		this.showModal.set(true);
	}

	public lastImage(): void {
		const images = this.project().images || [];
		this.modalImage.update((v) => (v === 0 ? images.length - 1 : v - 1));
	}

	public nextImage(): void {
		const images = this.project().images || [];
		this.modalImage.update((v) => (v === images.length - 1 ? 0 : v + 1));
	}
}
