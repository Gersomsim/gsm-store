import { Product } from '@domain/models'

import { BaseRepository } from './common/base.repository'

export interface ProductRepository extends BaseRepository<Product> {}
