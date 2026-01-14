import { Route } from '@angular/router'

import { ProductListPage } from './product-list-page/product-list-page'

export const productRoutes: Route[] = [
	{
		path: '',
		component: ProductListPage,
	},
]
