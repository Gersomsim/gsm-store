import { Component, inject, resource } from '@angular/core'

import { ProductList } from '@infra/features/product'
import { ProductFacade } from '@infra/store/facade'

@Component({
	selector: 'app-product-list-page',
	imports: [ProductList],
	templateUrl: './product-list-page.html',
	styleUrl: './product-list-page.css',
})
export class ProductListPage {
	productFacade = inject(ProductFacade)

	productRespource = resource({
		loader: async () => {
			return this.productFacade.loadAll()
		},
	})

	detailLink = (id: string): string[] => [`/products/detail/${id}`]
}
