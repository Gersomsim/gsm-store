import { Cart } from '@domain/models'
import { IMapperAPI } from '../common/mapper-api.interface'
import { ICartResponseDto } from './cart-response.dto'

export class CartApiMapper implements IMapperAPI<Cart, ICartResponseDto> {
    toModel(dto: ICartResponseDto): Cart {
        return new Cart({
            id: dto.id,
            userId: dto.userId,
            date: new Date(dto.date),
            products: dto.products.map(p => ({
                productId: p.productId,
                quantity: p.quantity,
            })),
        })
    }

    toDTO(model: Cart): ICartResponseDto {
        return {
            id: model.id,
            userId: model.userId,
            date: model.date.toISOString(),
            products: model.products.map(p => ({
                productId: p.productId,
                quantity: p.quantity,
            })),
        }
    }
}
