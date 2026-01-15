import { Component, signal } from '@angular/core'
import { RouterOutlet } from '@angular/router'

import { UiMainLayout } from '@infra/ui/templates/ui-main-layout/ui-main-layout'

@Component({
	selector: 'app-root',
	imports: [RouterOutlet, UiMainLayout],
	templateUrl: './app.html',
	styleUrl: './app.css',
})
export class App {
	protected readonly title = signal('gsm-store')
}
