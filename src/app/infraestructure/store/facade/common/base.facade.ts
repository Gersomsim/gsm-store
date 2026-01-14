import {
	CreateBaseUseCase,
	DeleteBaseUseCase,
	FindAllBaseUseCase,
	FindByIdBaseUseCase,
	UpdateBaseUseCase,
} from '@app/use-cases/common'
import { CreateDto, UpdateDto } from 'src/app/infraestructure/dto'

import { BaseState } from '../../state'

export abstract class BaseFacade<T> {
	constructor(
		private readonly _create: CreateBaseUseCase<T>,
		private readonly _findOne: FindByIdBaseUseCase<T>,
		private readonly _findAll: FindAllBaseUseCase<T>,
		private readonly _update: UpdateBaseUseCase<T>,
		private readonly _delete: DeleteBaseUseCase<T>,
		private readonly _state: BaseState<T>,
	) {}

	// Getters
	get item$() {
		return this._state.item
	}
	get items$() {
		return this._state.items
	}
	get loading$() {
		return this._state.loading
	}
	get error$() {
		return this._state.error
	}
	get hasError$() {
		return this._state.hasError
	}
	get isReady$() {
		return this._state.isReady
	}
	get isEmpty$() {
		return this._state.isEmpty
	}
	get hasItem$() {
		return this._state.hasItem
	}
	get itemCount$() {
		return this._state.itemCount
	}

	async create(item: CreateDto<T>) {
		this._state.setLoading(true)
		const result = await this._create.execute(item)
		this._state.setLoading(false)
		return result
	}
	async getOne(id: string) {
		this._state.setLoading(true)
		const result = await this._findOne.execute(id)
		this._state.setLoading(false)
		return result
	}
	async loadAll(filters?: any) {
		this._state.setLoading(true)
		const result = await this._findAll.execute()
		this._state.setLoading(false)
		return result
	}
	async update(id: string, entity: UpdateDto<T>) {
		this._state.setLoading(true)
		const result = await this._update.execute(id, entity)
		this._state.setLoading(false)
		return result
	}
	async delete(id: string) {
		this._state.setLoading(true)
		const result = await this._delete.execute(id)
		this._state.setLoading(false)
		return result
	}
}
