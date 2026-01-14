import { Component, computed, input } from '@angular/core'

import { LucideAngularModule, LucideIconData, StarIcon, XIcon } from 'lucide-angular'

import { IconType } from './icon-type'

@Component({
	selector: 'app-ui-icon',
	imports: [LucideAngularModule],
	template: `<lucide-angular [img]="icon()" [size]="size()" />`,
})
export class UiIcon {
	type = input<IconType>('x')
	size = input<number>()

	icon = computed(() => {
		const icons: Record<IconType, LucideIconData> = {
			star: StarIcon,
			x: XIcon,
		}

		return icons[this.type()]
	})
}
