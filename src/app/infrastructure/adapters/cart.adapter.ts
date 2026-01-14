import { Cart } from '@domain/models'
import { CartRepository } from '@domain/repositories'
import { CartApiMapper } from '@infra/dto/api'
import { HttpClient } from '@infra/http/http.client'
import { BaseAdapter } from './common/base.adapter'

export class CartAdapter extends BaseAdapter<Cart> implements CartRepository {
    private readonly mainPath = 'carts'

    constructor(private readonly http: HttpClient) {
        super('carts', http, new CartApiMapper())
    }
}
