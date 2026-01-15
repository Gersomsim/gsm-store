import { Component, signal } from '@angular/core'

import { UiIcon } from '@infra/ui/atoms'
import { UiLinkNavbar } from '@infra/ui/atoms/ui-link-navbar/ui-link-navbar'
import { UiDropdown } from '@infra/ui/molecules'
import { UiLogo } from '@infra/ui/molecules/ui-logo/ui-logo'

@Component({
	selector: 'app-ui-navbar',
	imports: [UiLinkNavbar, UiDropdown, UiIcon, UiLogo],
	templateUrl: './ui-navbar.html',
	styleUrl: './ui-navbar.css',
})
export class UiNavbar {
	links = [
		{
			link: ['products'],
			label: 'Products',
		},
		{
			link: ['cart'],
			label: 'Cart',
		},
		{
			link: ['about'],
			label: 'About',
		},
		{
			link: ['contact'],
			label: 'Contact',
		},
	]
	mobileMenuOpen = signal(false)

	toggleMobileMenu() {
		this.mobileMenuOpen.set(!this.mobileMenuOpen())
	}
}
