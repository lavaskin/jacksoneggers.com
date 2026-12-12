import { Component, HostListener, input, output } from '@angular/core';
import { ModalComponent } from '../modal/modal.component';

@Component({
	selector: 'app-lightbox',
	templateUrl: './lightbox.component.html',
	styleUrls: ['./lightbox.component.css'],
	imports: [ModalComponent],
})
export class LightboxComponent {
	public readonly title = input('');
	public readonly images = input<string[]>([]);
	public readonly activeIndex = input(0);
	public readonly show = input(false);

	public readonly activeIndexChange = output<number>();
	public readonly showChange = output<boolean>();

	@HostListener('window:keydown.arrowright')
	public onArrowRight(): void {
		if (this.show()) {
			this.next();
		}
	}

	@HostListener('window:keydown.arrowleft')
	public onArrowLeft(): void {
		if (this.show()) {
			this.prev();
		}
	}

	public next(): void {
		const imgs = this.images();
		if (imgs.length <= 1) return;
		this.activeIndexChange.emit((this.activeIndex() + 1) % imgs.length);
	}

	public prev(): void {
		const imgs = this.images();
		if (imgs.length <= 1) return;
		this.activeIndexChange.emit((this.activeIndex() - 1 + imgs.length) % imgs.length);
	}
}
