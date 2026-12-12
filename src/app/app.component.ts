import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { PixelRainComponent } from './components/pixel-rain/pixel-rain.component';
import { RainSettingsService } from './services/rain-settings.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.css'],
	imports: [RouterOutlet, NavbarComponent, PixelRainComponent]
})
export class AppComponent {
	public readonly rainSettings = inject(RainSettingsService);
	private readonly _router = inject(Router);

	constructor() {
		this._router.events.pipe(takeUntilDestroyed()).subscribe((evt) => {
			if (!(evt instanceof NavigationEnd)) {
				return;
			}
			window.scrollTo(0, 0);
		});
	}
}
