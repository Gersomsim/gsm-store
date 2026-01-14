import { Provider } from '@angular/core'

import { ProductImpRepository } from '@infra/repositories'

import { ProductToken } from './tokens'

export const DIProvider: Provider[] = [{ provide: ProductToken, useClass: ProductImpRepository }]
