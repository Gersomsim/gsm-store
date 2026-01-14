import { ProductFormDto } from '@app/interfaces/features'

import { CreateProductDto, UpdateProductDto } from '@infra/dto/product.dto'

export class ProductMapper {
	static toCreateDto(form: ProductFormDto): CreateProductDto {
		return {
			id: form.id,
			title: form.title,
			price: form.price,
			description: form.description,
			category: form.category,
			image: form.image,
		}
	}

	static toUpdateDto(form: ProductFormDto): UpdateProductDto {
		return {
			id: form.id,
			title: form.title,
			price: form.price,
			description: form.description,
			category: form.category,
			image: form.image,
		}
	}
}
