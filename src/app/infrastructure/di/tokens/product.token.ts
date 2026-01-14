import { InjectionToken } from '@angular/core'

import { ProductRepository } from '@domain/repositories'

export const ProductToken = new InjectionToken<ProductRepository>('PRODUCT_TOKEN')
