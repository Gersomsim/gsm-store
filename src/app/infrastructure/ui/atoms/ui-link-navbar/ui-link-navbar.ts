import { Component, computed, input } from '@angular/core'
import { RouterLink, RouterLinkActive } from '@angular/router'

@Component({
	selector: 'app-ui-link-navbar',
	imports: [RouterLink, RouterLinkActive],
	templateUrl: './ui-link-navbar.html',
	styles: [
		`
			:host {
				display: block;
			}
		`,
	],
})
export class UiLinkNavbar {
	link = input<string[]>([])
	classes = input<string>('')

	linkClasses = computed(() => {
		return `${this.classes()} rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-blue-500/75 dark:hover:bg-blue-700/75`
	})
	active = computed(() => {
		return 'bg-blue-700 dark:bg-blue-950/40'
	})
}
