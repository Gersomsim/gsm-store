import { CurrencyPipe } from '@angular/common'
import { Component, input } from '@angular/core'
import { RouterLink } from '@angular/router'

import { Product } from '@domain/models'

import { UiRating } from '@infra/ui/molecules/ui-rating/ui-rating'

@Component({
	selector: 'app-product-list',
	imports: [RouterLink, CurrencyPipe, UiRating],
	templateUrl: './product-list.html',
	styleUrl: './product-list.css',
})
export class ProductList {
	products = input<Product[] | null | undefined>(undefined)
	linkDetail = input<(id: string) => string[]>(() => [])
}
