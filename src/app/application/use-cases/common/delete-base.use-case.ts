import { BaseRepository } from '@domain/repositories'

export abstract class DeleteBaseUseCase<T> {
	constructor(private _repository: BaseRepository<T>) {}

	execute(id: string): Promise<void> {
		return this._repository.delete(id)
	}
}
