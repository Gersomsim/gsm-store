import { Injectable } from '@angular/core'

import { Product } from '@domain/models'

import { BaseState } from './common/base.state'

@Injectable({
	providedIn: 'root',
})
export class ProductState extends BaseState<Product> {
	constructor() {
		super({ storageKey: 'product', storable: true })
	}
}
