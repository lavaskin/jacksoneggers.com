import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { VisualEffectsService } from '../../services/visual-effects.service';
import { IconComponent } from '../icon/icon.component';

@Component({
	selector: 'app-navbar',
	templateUrl: './navbar.component.html',
	styleUrls: ['./navbar.component.css'],
	imports: [RouterLink, RouterLinkActive, IconComponent],
})
export class NavbarComponent {
	public readonly effects = inject(VisualEffectsService);
	public readonly scrolled = signal(false);

	public readonly rainLabel = computed(() => {
		const mode = this.effects.mode();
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
