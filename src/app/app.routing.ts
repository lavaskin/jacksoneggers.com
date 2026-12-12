import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { findExperience } from './data/lookup';
import { ExperienceComponent } from './pages/experience/experience.component';
import { HomeComponent } from './pages/home/home.component';
import { ProjectDetailComponent } from './pages/project-detail/project-detail.component';
import { ProjectsComponent } from './pages/projects/projects.component';

export const routes: Routes = [
	{ path: '', component: HomeComponent, pathMatch: 'full' },
	{ path: 'home', redirectTo: '' },
	{ path: 'projects', component: ProjectsComponent },
	{ path: 'projects/:slug', component: ProjectDetailComponent },
	{ path: 'experience', component: ExperienceComponent },
	{
		// Entries are anchors on the experience page; this keeps old /experience/:id links working
		path: 'experience/:id',
		redirectTo: ({ params }) =>
			inject(Router).createUrlTree(['/experience'], { fragment: findExperience(params['id'])?.id }),
	},
	{ path: '**', redirectTo: '' },
];
