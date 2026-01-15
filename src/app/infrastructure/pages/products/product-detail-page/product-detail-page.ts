import { Component, inject, resource } from '@angular/core'
import { ActivatedRoute } from '@angular/router'

import { ProductDetail } from '@infra/features/product'
import { ProductFacade } from '@infra/store/facade'

@Component({
	selector: 'app-product-detail-page',
	imports: [ProductDetail],
	templateUrl: './product-detail-page.html',
	styleUrl: './product-detail-page.css',
})
export class ProductDetailPage {
	productFacade = inject(ProductFacade)
	route = inject(ActivatedRoute)
	productId = this.route.snapshot.params['productId']

	productResource = resource({
		loader: async () => {
			const productId = this.productId
			return await this.productFacade.getOne(productId)
		},
	})
}
