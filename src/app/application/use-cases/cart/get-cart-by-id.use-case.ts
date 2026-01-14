import { Inject } from '@angular/core'
import { Cart } from '@domain/models'
import { CartRepository } from '@domain/repositories'
import { CartToken } from '@infra/di/tokens'
import { FindByIdBaseUseCase } from '../common'

export class GetCartByIdUseCase extends FindByIdBaseUseCase<Cart> {
    constructor(
        @Inject(CartToken)
        private readonly repository: CartRepository,
    ) {
        super(repository)
    }
}
