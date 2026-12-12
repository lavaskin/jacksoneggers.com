import { Component, ElementRef, effect, input, model, viewChild } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

/**
 * Full-screen screenshot viewer. Uses a native <dialog>, so the browser traps focus inside it,
 * closes it on Escape and puts focus back where it was afterwards.
 */
@Component({
	selector: 'app-lightbox',
	templateUrl: './lightbox.component.html',
	styleUrls: ['./lightbox.component.css'],
	imports: [IconComponent],
})
export class LightboxComponent {
	public readonly title = input('');
	public readonly images = input<string[]>([]);
	public readonly index = model(0);
	public readonly open = model(false);

	private readonly _dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

	constructor() {
		effect(() => {
			const dialog = this._dialog().nativeElement;
			if (this.open() && !dialog.open) {
				dialog.showModal();
			} else if (!this.open() && dialog.open) {
				dialog.close();
			}
		});
	}

	public close(): void {
		this.open.set(false);
	}

	/** Clicks on the dialog element itself (not its content) are clicks on the backdrop */
	public onDialogClick(event: MouseEvent): void {
		if (event.target === this._dialog().nativeElement) {
			this.close();
		}
	}

	public next(): void {
		const count = this.images().length;
		if (count > 1) this.index.set((this.index() + 1) % count);
	}

	public prev(): void {
		const count = this.images().length;
		if (count > 1) this.index.set((this.index() - 1 + count) % count);
	}
}
