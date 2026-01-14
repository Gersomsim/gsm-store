import { Inject } from '@angular/core'
import { Cart } from '@domain/models'
import { CartRepository } from '@domain/repositories'
import { CartToken } from '@infra/di/tokens'
import { FindAllBaseUseCase } from '../common'

export class GetAllCartsUseCase extends FindAllBaseUseCase<Cart> {
    constructor(
        @Inject(CartToken)
        private readonly repository: CartRepository,
    ) {
        super(repository)
    }
}
