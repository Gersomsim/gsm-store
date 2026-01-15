import { Component, HostListener, signal } from '@angular/core'

@Component({
	selector: 'app-ui-dropdown',
	imports: [],
	templateUrl: './ui-dropdown.html',
	styleUrl: './ui-dropdown.css',
})
export class UiDropdown {
	isOpen = signal(false)

	toggleDropdown() {
		this.isOpen.set(!this.isOpen())
	}

	closeDropdown() {
		this.isOpen.set(false)
	}

	@HostListener('document:click', ['$event'])
	onDocumentClick(event: MouseEvent) {
		const target = event.target as HTMLElement
		const dropdown = document.querySelector('.user-dropdown-container')

		if (dropdown && !dropdown.contains(target)) {
			this.closeDropdown()
		}
	}
}
