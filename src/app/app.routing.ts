import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ProjectDetailComponent } from './pages/project-detail/project-detail.component';
import { ExperienceComponent } from './pages/experience/experience.component';

export const routes: Routes = [
	{ path: 'home', component: HomeComponent },
	{ path: 'projects', component: ProjectsComponent },
	{ path: 'projects/:slug', component: ProjectDetailComponent },
	{ path: 'experience', component: ExperienceComponent },
	{ path: 'experience/:id', component: ExperienceComponent },
	{ path: '**', redirectTo: 'home' }
];
