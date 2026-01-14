import { BaseRepository } from '@domain/repositories'

import { CreateDto } from '@infra/dto'

export abstract class CreateBaseUseCase<T> {
	constructor(private _repository: BaseRepository<T>) {}

	execute(payload: CreateDto<T>): Promise<T> {
		return this._repository.create(payload)
	}
}
