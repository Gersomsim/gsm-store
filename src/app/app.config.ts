import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core'
import { provideRouter } from '@angular/router'

import { DIProvider } from '@infra/di/di.provider'

import { routes } from './app.routes'

export const appConfig: ApplicationConfig = {
	providers: [...DIProvider, provideBrowserGlobalErrorListeners(), provideRouter(routes)],
}
