import { RenderMode, ServerRoute } from '@angular/ssr';
import projects from './data/projects.data';

/**
 * Every real page is prerendered to static HTML at build time. Anything else
 * (old numeric URLs, typos) gets the client-rendered fallback, index.csr.html,
 * which the router then redirects.
 */
export const serverRoutes: ServerRoute[] = [
	{ path: '', renderMode: RenderMode.Prerender },
	{ path: 'projects', renderMode: RenderMode.Prerender },
	{
		path: 'projects/:slug',
		renderMode: RenderMode.Prerender,
		getPrerenderParams: async () => projects.map((p) => ({ slug: p.id })),
	},
	{ path: 'experience', renderMode: RenderMode.Prerender },
	{ path: '**', renderMode: RenderMode.Client },
];
