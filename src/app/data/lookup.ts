import Experience, { ExperienceId } from '../models/experience.model';
import Project from '../models/project.model';
import experiences from './experience.data';
import projects from './projects.data';

const experienceById = new Map(experiences.map((e) => [e.id, e]));

export function getExperience(id: ExperienceId): Experience {
	const experience = experienceById.get(id);
	if (!experience) throw new Error(`No experience with id "${id}"`);
	return experience;
}

export function projectsFor(id: ExperienceId): Project[] {
	return projects.filter((p) => p.experience === id);
}

/** Finds a project by its slug, or by the numeric id the old site used */
export function findProject(param: string): Project | undefined {
	return projects.find((p) => p.id === param || String(p.legacyId) === param);
}

/** Finds an experience by its slug, or by the numeric id the old site used */
export function findExperience(param: string): Experience | undefined {
	return experiences.find((e) => e.id === param || String(e.legacyId) === param);
}
