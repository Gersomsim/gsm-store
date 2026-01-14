import { Injectable } from '@angular/core'

import { Product } from '@domain/models'
import { ProductRepository } from '@domain/repositories'

import { ProductAdapter } from '@infra/adapters/product.adapter'

import { BaseImpRepository } from './common/base.imp-repository'

@Injectable()
export class ProductImpRepository extends BaseImpRepository<Product> implements ProductRepository {
	constructor(private readonly adapter: ProductAdapter) {
		super(adapter)
	}
}
