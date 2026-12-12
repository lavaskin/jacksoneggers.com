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

/** Finds an entry by its slug, or by the numeric id the old site used */
function findBySlugOrLegacyId<T extends { id: string; legacyId?: number }>(list: readonly T[], param: string): T | undefined {
	return list.find((entry) => entry.id === param || (entry.legacyId !== undefined && String(entry.legacyId) === param));
}

export function findProject(param: string): Project | undefined {
	return findBySlugOrLegacyId(projects, param);
}

export function findExperience(param: string): Experience | undefined {
	return findBySlugOrLegacyId(experiences, param);
}
