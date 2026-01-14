import { Injectable } from '@angular/core'

import { Cart } from '@domain/models'
import { CartRepository } from '@domain/repositories'

import { CartAdapter } from '@infra/adapters/cart.adapter'

import { BaseImpRepository } from './common/base.imp-repository'

@Injectable()
export class CartImpRepository extends BaseImpRepository<Cart> implements CartRepository {
	constructor(private readonly adapter: CartAdapter) {
		super(adapter)
	}
}
