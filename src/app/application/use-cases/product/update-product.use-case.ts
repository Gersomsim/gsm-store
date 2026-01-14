import { Inject } from '@angular/core'

import { Product } from '@domain/models'
import { ProductRepository } from '@domain/repositories'

import { ProductToken } from '@infra/di/tokens'

import { UpdateBaseUseCase } from '../common'

export class UpdateProductUseCase extends UpdateBaseUseCase<Product> {
	constructor(
		@Inject(ProductToken)
		private readonly repository: ProductRepository,
	) {
		super(repository)
	}
}
