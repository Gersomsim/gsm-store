import { Provider } from '@angular/core'

import { CartImpRepository, ProductImpRepository } from '@infra/repositories'

import { CartToken, ProductToken } from './tokens'

export const DIProvider: Provider[] = [
    { provide: ProductToken, useClass: ProductImpRepository },
    { provide: CartToken, useClass: CartImpRepository },
]
