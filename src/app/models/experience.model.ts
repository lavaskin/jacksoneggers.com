import { DateRange } from '../utils/dates';
import { SkillEnum } from './enums/skills.enum';

export type ExperienceId = 'office-ally' | 'buildable' | 'etherform' | 'independent' | 'oregon-state';

export type ExperienceKind = 'job' | 'independent' | 'education';

export default interface Experience extends DateRange {
	/** Also the URL slug */
	id: ExperienceId;
	/** Numeric id the previous version of the site used in its URLs, for entries it had */
	legacyId?: number;
	kind: ExperienceKind;
	shortName: string;

	link?: string;
	place: string;
	position: string;
	summary: string;
	highlights: string[];
	skills: SkillEnum[];
}
