import { Routes } from '@angular/router'

export const routes: Routes = [
	{
		path: '',
		loadChildren: () => import('./infrastructure/pages/pages.routes').then(m => m.pagesRoutes),
	},
]
