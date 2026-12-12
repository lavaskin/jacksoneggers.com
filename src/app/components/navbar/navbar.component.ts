import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { RainSettingsService } from '../../services/rain-settings.service';
import { IconComponent } from '../icon/icon.component';

@Component({
	selector: 'app-navbar',
	templateUrl: './navbar.component.html',
	styleUrls: ['./navbar.component.css'],
	imports: [RouterLink, RouterLinkActive, IconComponent],
})
export class NavbarComponent {
	public readonly rainSettings = inject(RainSettingsService);
	public readonly scrolled = signal(false);

	public readonly rainLabel = computed(() => {
		const mode = this.rainSettings.mode();
		if (mode === 'storm') return 'Storm';
		if (mode === 'drizzle') return 'Rain';
		return 'Dry';
	});

	constructor() {
		const destroyRef = inject(DestroyRef);

		afterNextRender(() => {
			const onScroll = () => this.scrolled.set(window.scrollY > 12);
			window.addEventListener('scroll', onScroll, { passive: true });
			onScroll();
			destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
		});
	}
}
