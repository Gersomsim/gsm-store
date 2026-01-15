import { Component, input } from '@angular/core'

import { Product } from '@domain/models'

import { UiRating } from '@infra/ui/molecules'

@Component({
	selector: 'app-product-detail',
	imports: [UiRating],
	templateUrl: './product-detail.html',
	styleUrl: './product-detail.css',
})
export class ProductDetail {
	product = input<Product | null | undefined>(undefined)
}
