import { BaseRepository } from '@domain/repositories'

export abstract class FindByIdBaseUseCase<T> {
	constructor(private _repository: BaseRepository<T>) {}

	execute(id: number): Promise<T> {
		return this._repository.getOne(id)
	}
}
