import { Inject, Injectable } from '@angular/core'

import { Product } from '@domain/models'
import { ProductRepository } from '@domain/repositories'

import { ProductToken } from '@infra/di/tokens'

import { FindByIdBaseUseCase } from '../common'

@Injectable({
	providedIn: 'root',
})
export class GetProductByIdUseCase extends FindByIdBaseUseCase<Product> {
	constructor(
		@Inject(ProductToken)
		private readonly repository: ProductRepository,
	) {
		super(repository)
	}
}
