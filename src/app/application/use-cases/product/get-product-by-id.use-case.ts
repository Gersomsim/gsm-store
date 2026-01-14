import { Inject } from '@angular/core'

import { Product } from '@domain/models'
import { ProductRepository } from '@domain/repositories'

import { ProductToken } from '@infra/di/tokens'

import { FindByIdBaseUseCase } from '../common'

export class GetProductByIdUseCase extends FindByIdBaseUseCase<Product> {
	constructor(
		@Inject(ProductToken)
		private readonly repository: ProductRepository,
	) {
		super(repository)
	}
}
