import { CreateDto, UpdateDto } from 'src/app/infraestructure/dto'

export interface BaseRepository<T> {
	getAll(filters?: any): Promise<T[]>
	getOne(id: string): Promise<T>
	create(payload: CreateDto<T>): Promise<T>
	update(id: string, entity: UpdateDto<T>): Promise<T>
	delete(id: string): Promise<void>
}
