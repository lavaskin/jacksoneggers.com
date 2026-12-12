import { SkillEnum } from './enums/skills.enum';
import { ExperienceId } from './experience.model';
import Link from './link.model';

export type ProjectId =
	| 'service-center'
	| 'mentor-roulette-tracker'
	| 'guapish-platform'
	| 'catholictv'
	| 'slidermetrix'
	| 'review-clips-creator'
	| 'quiz-helper'
	| 'tierlist-maker'
	| 'stanford-health-tracker'
	| 'cranny-gui'
	| 'slimes-discord-bot'
	| 'jacksoneggers-com'
	| 'draw-and-play'
	| 'league-lookup';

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
	/** Also the URL slug */
	id: ProjectId;
	/** Numeric id the previous version of the site used in its URLs, for entries it had */
	legacyId?: number;

	title: string;
	tagline: string;
	description: string;
	overview?: string;
	highlights: string[];
	architecture?: ArchitectureNode[];
	year: string;
	role: string;
	category: ProjectCategory;
	/** Shown in "Selected work" on the home page */
	featured?: boolean;

	links?: Link[];
	images?: string[];
	skills: SkillEnum[];

	experience: ExperienceId;
}
