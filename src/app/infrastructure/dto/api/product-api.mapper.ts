import { Product } from '@domain/models'

import { IMapperAPI } from '../common/mapper-api.interface'
import { IProductResponseDto } from './product-response.dto'

export class ProductApiMapper implements IMapperAPI<Product, IProductResponseDto> {
	toModel(dto: IProductResponseDto): Product {
		return new Product({
			id: dto.id,
			title: dto.title,
			price: dto.price,
			description: dto.description,
			category: dto.category,
			image: dto.image,
			rating: {
				rate: dto.rating.rate,
				count: dto.rating.count,
			},
		})
	}

	toDTO(model: Product): IProductResponseDto {
		return {
			id: model.id,
			title: model.title,
			price: model.price,
			description: model.description,
			category: model.category,
			image: model.image,
			rating: model.rating,
		}
	}
}
