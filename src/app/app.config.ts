import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core'
import { provideRouter } from '@angular/router'

import { ToastNoAnimation, provideToastr } from 'ngx-toastr'

import { DIProvider } from '@infra/di/di.provider'

import { routes } from './app.routes'

export const appConfig: ApplicationConfig = {
	providers: [
		...DIProvider,
		provideBrowserGlobalErrorListeners(),
		provideRouter(routes),
		provideToastr({
			toastComponent: ToastNoAnimation,
			timeOut: 2000,
			positionClass: 'toast-top-right',
			preventDuplicates: true,
			progressBar: true,
		}),
	],
}
