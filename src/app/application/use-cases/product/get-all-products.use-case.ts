import { Inject, Injectable } from '@angular/core'

import { Product } from '@domain/models'
import { ProductRepository } from '@domain/repositories'

import { ProductToken } from '@infra/di/tokens'

import { FindAllBaseUseCase } from '../common'

@Injectable({
	providedIn: 'root',
})
export class GetAllProductsUseCase extends FindAllBaseUseCase<Product> {
	constructor(
		@Inject(ProductToken)
		private readonly repository: ProductRepository,
	) {
		super(repository)
	}
}
