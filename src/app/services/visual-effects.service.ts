import { Injectable, signal } from '@angular/core';

export type RainMode = 'drizzle' | 'storm' | 'off';

/** The pixel rain and CRT scanline settings, toggled from the navbar */
@Injectable({
	providedIn: 'root'
})
export class VisualEffectsService {
	private readonly _prefersReducedMotion =
		typeof window !== 'undefined' &&
		window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

	public readonly mode = signal<RainMode>(this._prefersReducedMotion ? 'off' : 'drizzle');
	public readonly wind = signal<boolean>(true);
	public readonly scanlines = signal<boolean>(!this._prefersReducedMotion);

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
		this.scanlines.update((v) => !v);
	}
}
