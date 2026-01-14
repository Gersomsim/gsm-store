import { CreateDto, UpdateDto } from 'src/app/infraestructure/dto'

export interface BaseRepository<T> {
	getAll(filters?: any): Promise<T[]>
	getOne(id: number): Promise<T>
	create(payload: CreateDto<T>): Promise<T>
	update(id: number, entity: UpdateDto<T>): Promise<T>
	delete(id: number): Promise<void>
}
