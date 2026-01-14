import { Route } from '@angular/router'

export const pagesRoutes: Route[] = [
	{
		path: 'products',
		loadChildren: () => import('./products/product.routes').then(m => m.productRoutes),
	},
	{
		path: '',
		redirectTo: 'products',
		pathMatch: 'full',
	},
]
