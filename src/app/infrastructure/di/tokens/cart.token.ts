import { InjectionToken } from '@angular/core'
import { CartRepository } from '@domain/repositories'

export const CartToken = new InjectionToken<CartRepository>('CART_TOKEN')
