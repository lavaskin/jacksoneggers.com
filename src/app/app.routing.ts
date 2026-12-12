import { inject } from '@angular/core';
import { CanActivateFn, RedirectCommand, ResolveFn, Router, Routes } from '@angular/router';
import { findExperience, findProject } from './data/lookup';
import { ExperienceComponent } from './pages/experience/experience.component';
import { HomeComponent } from './pages/home/home.component';
import { ProjectDetailComponent } from './pages/project-detail/project-detail.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { PageMeta } from './services/page-meta.strategy';

const projectMeta: ResolveFn<PageMeta> = (route) => {
	const project = findProject(route.paramMap.get('slug') ?? '');
	return project
		? { title: project.title, description: project.tagline }
		: { title: 'Project not found', description: "There's no project at this address." };
};

/** Old links used numeric ids (/projects/9); this sends them on to the slug */
const redirectLegacyProjectId: CanActivateFn = (route) => {
	const param = route.paramMap.get('slug') ?? '';
	const project = findProject(param);
	if (!project || project.id === param) return true;
	const router = inject(Router);
	return new RedirectCommand(router.createUrlTree(['/projects', project.id]), { replaceUrl: true });
};

export const routes: Routes = [
	{
		path: '',
		component: HomeComponent,
		pathMatch: 'full',
		data: {
			meta: {
				description:
					'Jackson Eggers is a full-stack software engineer in San Antonio, TX, building Angular and .NET apps for healthcare, streaming and his own self-hosted platforms.',
			} satisfies PageMeta,
		},
	},
	{ path: 'home', redirectTo: '' },
	{
		path: 'projects',
		component: ProjectsComponent,
		data: {
			meta: {
				title: 'Projects',
				description:
					'Projects Jackson Eggers has built at work and on his own, from healthcare and streaming platforms to self-hosted apps and developer tools.',
			} satisfies PageMeta,
		},
	},
	{
		path: 'projects/:slug',
		component: ProjectDetailComponent,
		canActivate: [redirectLegacyProjectId],
		resolve: { meta: projectMeta },
	},
	{
		path: 'experience',
		component: ExperienceComponent,
		data: {
			meta: {
				title: 'Experience',
				description: 'Where Jackson Eggers has worked, what he did there and the projects that came out of it.',
			} satisfies PageMeta,
		},
	},
	{
		// The old site linked to /experience/:id with numeric ids; entries are now anchors on the experience page
		path: 'experience/:id',
		redirectTo: ({ params }) =>
			inject(Router).createUrlTree(['/experience'], { fragment: findExperience(params['id'])?.id }),
	},
	{ path: '**', redirectTo: '' },
];
