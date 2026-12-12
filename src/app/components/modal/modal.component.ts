import { Component, input, output, ViewChild, ElementRef, HostListener } from '@angular/core';

@Component({
	selector: 'app-modal',
	templateUrl: './modal.component.html',
	styleUrls: ['./modal.component.css'],
})
export class ModalComponent {
	public show = input(false);
	public showChange = output<boolean>();

	public allowBackgroundClose = input(true);
	public title = input('');

	@ViewChild('background') public background?: ElementRef<HTMLElement>;

	@HostListener('window:keydown.escape')
	public onEscape(): void {
		if (this.show()) {
			this.close();
		}
	}

	public close(event?: MouseEvent): void {
		if (event !== undefined) {
			if (event.target === this.background?.nativeElement && this.allowBackgroundClose()) {
				this.showChange.emit(false);
			}
		} else {
			this.showChange.emit(false);
		}
	}
}
