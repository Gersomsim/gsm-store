import { Inject } from '@angular/core'
import { Cart } from '@domain/models'
import { CartRepository } from '@domain/repositories'
import { CartToken } from '@infra/di/tokens'
import { DeleteBaseUseCase } from '../common'

export class DeleteCartUseCase extends DeleteBaseUseCase<Cart> {
    constructor(
        @Inject(CartToken)
        private readonly repository: CartRepository,
    ) {
        super(repository)
    }
}
