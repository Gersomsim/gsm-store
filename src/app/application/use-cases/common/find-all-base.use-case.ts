import { BaseRepository } from '@domain/repositories'

export abstract class FindAllBaseUseCase<T> {
	constructor(private _repository: BaseRepository<T>) {}

	execute(filters?: any): Promise<T[]> {
		return this._repository.getAll(filters)
	}
}
