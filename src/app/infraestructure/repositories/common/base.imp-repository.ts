import { BaseRepository as DomainRepository } from '@domain/repositories'

import { BaseAdapter } from '../../adapters/common/base.adapter'
import { CreateDto, UpdateDto } from '../../dto'

export abstract class BaseRepository<T> implements DomainRepository<T> {
	constructor(private readonly _adapter: BaseAdapter<T>) {}

	getAll(filter?: any): Promise<T[]> {
		return this._adapter.getAll(filter)
	}
	getOne(id: number): Promise<T> {
		return this._adapter.getOne(id)
	}
	create(payload: CreateDto<T>): Promise<T> {
		return this._adapter.create(payload)
	}
	update(id: number, entity: UpdateDto<T>): Promise<T> {
		return this._adapter.update(id, entity)
	}
	delete(id: number): Promise<void> {
		return this._adapter.delete(id)
	}
}
