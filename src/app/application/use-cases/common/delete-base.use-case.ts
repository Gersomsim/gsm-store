import { BaseRepository } from '@domain/repositories'

export abstract class DeleteBaseUseCase<T> {
	constructor(private _repository: BaseRepository<T>) {}

	execute(id: number): Promise<void> {
		return this._repository.delete(id)
	}
}
