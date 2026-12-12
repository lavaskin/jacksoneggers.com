import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE_URL } from '../data/contact';

/** A page's title and description, kept in its route's `data.meta` (directly, or from a resolver) */
export interface PageMeta {
	/** Page name; the site name is added after it. Leave out for the home page. */
	title?: string;
	description: string;
}

/**
 * Sets the title, description, canonical URL and link-preview tags after every navigation,
 * from the `meta` of the deepest active route. Runs while prerendering too, so each page's
 * static HTML has its own tags.
 */
@Injectable()
export class PageMetaStrategy extends TitleStrategy {
	private readonly _title = inject(Title);
	private readonly _meta = inject(Meta);
	private readonly _document = inject(DOCUMENT);

	public override updateTitle(snapshot: RouterStateSnapshot): void {
		let route = snapshot.root;
		while (route.firstChild) {
			route = route.firstChild;
		}
		const meta = route.data['meta'] as PageMeta | undefined;
		if (!meta) return;

		const path = snapshot.url.split(/[?#]/)[0];
		const fullTitle = meta.title ? `${meta.title} · Jackson Eggers` : 'Jackson Eggers · Full-Stack Software Engineer';
		const url = SITE_URL + (path === '/' ? '' : path);

		this._title.setTitle(fullTitle);
		this._meta.updateTag({ name: 'description', content: meta.description });
		this._meta.updateTag({ property: 'og:title', content: fullTitle });
		this._meta.updateTag({ property: 'og:description', content: meta.description });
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
