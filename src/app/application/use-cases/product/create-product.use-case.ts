import { Inject, Injectable } from '@angular/core'

import { Product } from '@domain/models'
import { ProductRepository } from '@domain/repositories'

import { ProductToken } from '@infra/di/tokens'

import { CreateBaseUseCase } from '../common'

@Injectable({
	providedIn: 'root',
})
export class CreateProductUseCase extends CreateBaseUseCase<Product> {
	constructor(
		@Inject(ProductToken)
		private readonly repository: ProductRepository,
	) {
		super(repository)
	}
}
