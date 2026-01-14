import { BaseRepository } from '@domain/repositories'

import { UpdateDto } from '@infra/dto'

export abstract class UpdateBaseUseCase<T> {
	constructor(private _repository: BaseRepository<T>) {}

	execute(id: string, entity: UpdateDto<T>): Promise<T> {
		return this._repository.update(id, entity)
	}
}
