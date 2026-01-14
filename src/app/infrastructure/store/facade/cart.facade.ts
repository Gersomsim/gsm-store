import {
    CreateCartUseCase,
    DeleteCartUseCase,
    GetAllCartsUseCase,
    GetCartByIdUseCase,
    UpdateCartUseCase,
} from '@app/use-cases/cart'
import { Cart } from '@domain/models'
import { CartState } from '../state/cart.state'
import { BaseFacade } from './common/base.facade'

export class CartFacade extends BaseFacade<Cart> {
    constructor(
        private readonly createUseCase: CreateCartUseCase,
        private readonly updateUseCase: UpdateCartUseCase,
        private readonly deleteUseCase: DeleteCartUseCase,
        private readonly getOneUseCase: GetCartByIdUseCase,
        private readonly getAllUseCase: GetAllCartsUseCase,
        private readonly state: CartState,
    ) {
        super(createUseCase, getOneUseCase, getAllUseCase, updateUseCase, deleteUseCase, state)
    }
}
