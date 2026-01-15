import { Component } from '@angular/core'

import { UiNavbar } from '@infra/ui/organism'

@Component({
	selector: 'app-ui-main-layout',
	imports: [UiNavbar],
	templateUrl: './ui-main-layout.html',
	styleUrl: './ui-main-layout.css',
})
export class UiMainLayout {}
