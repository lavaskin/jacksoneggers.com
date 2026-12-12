import { Injectable, afterNextRender, computed, signal } from '@angular/core';

export type RainMode = 'drizzle' | 'storm' | 'off';

/**
 * The pixel rain and CRT scanline settings, toggled from the navbar.
 *
 * Both start off for people who prefer reduced motion. Prerendered pages can't know that
 * preference, so until the visitor picks, the stylesheet decides whether scanlines show
 * (see `.crt-scanlines--auto`), and the rain, which only ever runs in the browser, is
 * switched off once the page has loaded.
 */
@Injectable({
	providedIn: 'root'
})
export class VisualEffectsService {
	private readonly _prefersReducedMotion = signal(false);
	/** Null until the visitor toggles scanlines */
	private readonly _scanlinesChoice = signal<boolean | null>(null);

	public readonly mode = signal<RainMode>('drizzle');
	public readonly wind = signal<boolean>(true);
	public readonly scanlinesChoice = this._scanlinesChoice.asReadonly();
	public readonly scanlines = computed(() => this._scanlinesChoice() ?? !this._prefersReducedMotion());

	constructor() {
		afterNextRender(() => {
			if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
				this._prefersReducedMotion.set(true);
				this.mode.set('off');
			}
		});
	}

	public cycleMode(): void {
		this.mode.update((current) => {
			if (current === 'drizzle') return 'storm';
			if (current === 'storm') return 'off';
			return 'drizzle';
		});
	}

	public toggleWind(): void {
		this.wind.update((v) => !v);
	}

	public toggleScanlines(): void {
		this._scanlinesChoice.set(!this.scanlines());
	}
}
