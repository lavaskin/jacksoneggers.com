import { Component, computed, input } from '@angular/core';
import { ICONS, IconName } from '../../icons';

@Component({
	selector: 'app-icon',
	template: `
		<svg [attr.viewBox]="viewBox()" aria-hidden="true" focusable="false">
			<path [attr.d]="path()" fill="currentColor" />
		</svg>
	`,
	styles: [`
		:host {
			display: inline-flex;
			flex-shrink: 0;
			line-height: 1;
		}
		svg {
			height: 1em;
			width: auto;
			overflow: visible;
		}
	`],
})
export class IconComponent {
	public readonly name = input.required<IconName>();

	private readonly _icon = computed(() => ICONS[this.name()].icon);

	public readonly viewBox = computed(() => `0 0 ${this._icon()[0]} ${this._icon()[1]}`);
	public readonly path = computed(() => {
		const data = this._icon()[4];
		return Array.isArray(data) ? data.join(' ') : data;
	});
}
