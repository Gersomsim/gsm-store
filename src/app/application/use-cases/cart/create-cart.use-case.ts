import { Inject } from '@angular/core'
import { Cart } from '@domain/models'
import { CartRepository } from '@domain/repositories'
import { CartToken } from '@infra/di/tokens'
import { CreateBaseUseCase } from '../common'

export class CreateCartUseCase extends CreateBaseUseCase<Cart> {
    constructor(
        @Inject(CartToken)
        private readonly repository: CartRepository,
    ) {
        super(repository)
    }
}
