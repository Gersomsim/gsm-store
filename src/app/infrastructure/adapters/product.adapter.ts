import { Injectable } from '@angular/core'

import { Product } from '@domain/models'
import { ProductRepository } from '@domain/repositories'

import { ProductApiMapper } from '@infra/dto/api'
import { HttpClient } from '@infra/http/http.client'

import { BaseAdapter } from './common/base.adapter'

@Injectable({
	providedIn: 'root',
})
export class ProductAdapter extends BaseAdapter<Product> implements ProductRepository {
	private readonly mainPath = 'products'

	constructor(private readonly http: HttpClient) {
		super('products', http, new ProductApiMapper())
	}
}
