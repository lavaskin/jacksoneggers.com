import { ExperienceIdEnum } from "./enums/experience.enum";
import { ProjectIdEnum } from "./enums/projects.enum";
import { SkillEnum } from "./enums/skills.enum";
import Link from "./link.model";

export interface ArchitectureNode {
	layer: string;
	tech: string;
	detail: string;
}

export type ProjectCategory =
	| 'Production'
	| 'Enterprise'
	| 'Open Source'
	| 'Client Work'
	| 'Academic';

export default interface Project {
	id: ProjectIdEnum;
	slug: string;

	title: string;
	tagline: string;
	description: string;
	overview?: string;
	highlights: string[];
	architecture?: ArchitectureNode[];
	year: string;
	role: string;
	category: ProjectCategory;
	featured?: boolean;

	links?: Link[];
	images?: string[];
	skills: SkillEnum[];

	relevantExperience?: ExperienceIdEnum;
}
