import { Injectable } from '@angular/core'

import {
	CreateProductUseCase,
	DeleteProductUseCase,
	GetAllProductsUseCase,
	GetProductByIdUseCase,
	UpdateProductUseCase,
} from '@app/use-cases/product'

import { Product } from '@domain/models'

import { ProductState } from '../state/product.state'
import { BaseFacade } from './common/base.facade'

@Injectable({
	providedIn: 'root',
})
export class ProductFacade extends BaseFacade<Product> {
	constructor(
		private readonly createUseCase: CreateProductUseCase,
		private readonly updateUseCase: UpdateProductUseCase,
		private readonly deleteUseCase: DeleteProductUseCase,
		private readonly getOneUseCase: GetProductByIdUseCase,
		private readonly getAllUseCase: GetAllProductsUseCase,
		private readonly state: ProductState,
	) {
		super(createUseCase, getOneUseCase, getAllUseCase, updateUseCase, deleteUseCase, state)
	}
}
