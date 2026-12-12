import { ExperienceIdEnum } from "./enums/experience.enum";
import { ProjectIdEnum } from "./enums/projects.enum";
import { SkillEnum } from "./enums/skills.enum";

export default interface Experience {
	id: ExperienceIdEnum;
	shortName: string;

	link?: string;
	place: string;
	position: string;
	description: string;
	start: string;
	end: string;

	relevantProjects: ProjectIdEnum[];
	skills?: SkillEnum[];
}
