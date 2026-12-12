import { DOCUMENT, Component, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { PixelRainComponent } from './components/pixel-rain/pixel-rain.component';
import { IconComponent } from './components/icon/icon.component';
import { VisualEffectsService } from './services/visual-effects.service';
import { CONTACT } from './data/contact';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.css'],
	imports: [RouterOutlet, NavbarComponent, PixelRainComponent, IconComponent],
})
export class AppComponent {
	public readonly effects = inject(VisualEffectsService);
	public readonly contact = CONTACT;
	public readonly year = new Date().getFullYear();

	constructor() {
		// Keep anchor scrolls (like /experience#buildable) clear of the sticky navbar
		const document = inject(DOCUMENT);
		inject(ViewportScroller).setOffset(() => {
			const navHeight = document.querySelector('app-navbar')?.getBoundingClientRect().height ?? 0;
			return [0, navHeight + 16];
		});
	}
}
