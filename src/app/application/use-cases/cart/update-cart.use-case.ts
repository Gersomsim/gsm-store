import { Inject } from '@angular/core'
import { Cart } from '@domain/models'
import { CartRepository } from '@domain/repositories'
import { CartToken } from '@infra/di/tokens'
import { UpdateBaseUseCase } from '../common'

export class UpdateCartUseCase extends UpdateBaseUseCase<Cart> {
    constructor(
        @Inject(CartToken)
        private readonly repository: CartRepository,
    ) {
        super(repository)
    }
}
