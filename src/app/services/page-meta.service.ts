import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_URL } from '../data/contact';

export interface PageMeta {
	/** Page name; the site name is added after it. Leave out for the home page. */
	title?: string;
	description: string;
	/** Path of the page, like '/projects' */
	path: string;
}

/** Sets the title, description, canonical URL and link-preview tags for the current page */
@Injectable({ providedIn: 'root' })
export class PageMetaService {
	private readonly _title = inject(Title);
	private readonly _meta = inject(Meta);
	private readonly _document = inject(DOCUMENT);

	public set({ title, description, path }: PageMeta): void {
		const fullTitle = title ? `${title} · Jackson Eggers` : 'Jackson Eggers · Full-Stack Software Engineer';
		const url = SITE_URL + (path === '/' ? '' : path);

		this._title.setTitle(fullTitle);
		this._meta.updateTag({ name: 'description', content: description });
		this._meta.updateTag({ property: 'og:title', content: fullTitle });
		this._meta.updateTag({ property: 'og:description', content: description });
		this._meta.updateTag({ property: 'og:url', content: url });

		let canonical = this._document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
		if (!canonical) {
			canonical = this._document.createElement('link');
			canonical.rel = 'canonical';
			this._document.head.appendChild(canonical);
		}
		canonical.href = url;
	}
}
