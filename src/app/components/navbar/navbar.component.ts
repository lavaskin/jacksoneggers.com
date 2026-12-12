import { Component, inject, DestroyRef, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RainSettingsService } from '../../services/rain-settings.service';

@Component({
	selector: 'app-navbar',
	templateUrl: './navbar.component.html',
	styleUrls: ['./navbar.component.css'],
	imports: [RouterModule],
})
export class NavbarComponent {
	public readonly rainSettings = inject(RainSettingsService);
	public readonly scrolled = signal(false);

	private readonly _destroyRef = inject(DestroyRef);

	constructor() {
		const onScroll = () => {
			this.scrolled.set(window.scrollY > 12);
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();

		this._destroyRef.onDestroy(() => {
			window.removeEventListener('scroll', onScroll);
		});
	}

	public rainLabel(): string {
		const mode = this.rainSettings.mode();
		if (mode === 'storm') return 'STORM';
		if (mode === 'drizzle') return 'RAIN';
		return 'DRY';
	}
}
