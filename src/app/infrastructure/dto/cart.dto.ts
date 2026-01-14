import { Cart } from '@domain/models'
import { CreateDto, UpdateDto } from './create.dto'

export type CreateCartDto = CreateDto<Cart>
export type UpdateCartDto = UpdateDto<Cart>
