import { Product } from '@domain/models'

import { BaseState } from './common/base.state'

export class ProductState extends BaseState<Product> {
	constructor() {
		super({ storageKey: 'product', storable: true })
	}
}
