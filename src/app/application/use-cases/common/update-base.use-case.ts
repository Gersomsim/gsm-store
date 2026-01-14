import { UpdateDto } from 'src/app/infraestructure/dto'

import { BaseRepository } from '@domain/repositories'

export abstract class UpdateBaseUseCase<T> {
	constructor(private _repository: BaseRepository<T>) {}

	execute(id: number, entity: UpdateDto<T>): Promise<T> {
		return this._repository.update(id, entity)
	}
}
