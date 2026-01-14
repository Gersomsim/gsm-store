import { Product } from '@domain/models'

import { CreateDto, UpdateDto } from './create.dto'

export type CreateProductDto = CreateDto<Product>
export type UpdateProductDto = UpdateDto<Product>
