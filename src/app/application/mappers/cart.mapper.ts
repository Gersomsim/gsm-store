import { CartFormDto } from '@app/interfaces/features'

import { CreateCartDto, UpdateCartDto } from '@infra/dto/cart.dto'

export class CartMapper {
	static toCreateDto(form: CartFormDto): CreateCartDto {
		return {
			id: form.id,
			userId: form.userId,
			products: form.products,
		}
	}

	static toUpdateDto(form: CartFormDto): UpdateCartDto {
		return {
			id: form.id,
			userId: form.userId,
			products: form.products,
		}
	}
}
