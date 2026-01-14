import { CreateDto } from 'src/app/infraestructure/dto'

import { BaseRepository } from '@domain/repositories'

export abstract class CreateBaseUseCase<T> {
	constructor(private _repository: BaseRepository<T>) {}

	execute(payload: CreateDto<T>): Promise<T> {
		return this._repository.create(payload)
	}
}
