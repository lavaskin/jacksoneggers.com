import { Component, input } from '@angular/core';

@Component({
	selector: 'app-chip',
	templateUrl: './chip.component.html',
	styleUrls: ['./chip.component.css'],
})
export class ChipComponent {
	public text = input('');
	public active = input(false);
	public interactive = input(false);
	public iconClasses = input('');
}
