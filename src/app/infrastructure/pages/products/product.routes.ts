import { Route } from '@angular/router'

import { ProductDetailPage } from './product-detail-page/product-detail-page'
import { ProductListPage } from './product-list-page/product-list-page'

export const productRoutes: Route[] = [
	{
		path: '',
		component: ProductListPage,
	},
	{
		path: 'detail/:productId',
		component: ProductDetailPage,
	},
]
