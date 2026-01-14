import { Cart } from '@domain/models'
import { BaseState } from './common/base.state'

export class CartState extends BaseState<Cart> {
    constructor() {
        super({ storageKey: 'cart', storable: true })
    }
}
