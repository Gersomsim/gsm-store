import { BaseRepository } from '@domain/repositories'

import { CreateDto, UpdateDto } from '../../dto'
import { HttpClient } from '../../http/http.client'

export abstract class BaseAdapter<T, D = any> implements BaseRepository<T> {
	private API = ''
	private urlAPI: string

	constructor(
		private readonly path: string,
		private readonly httpClient: HttpClient,
	) {
		this.urlAPI = `${this.API}/${this.path}`
	}

	getAll(filter?: any): Promise<T[]> {
		return this.httpClient.get<T[]>(this.urlAPI).filters(filter).execute()
	}

	getOne(id: string): Promise<T> {
		return this.httpClient.get<T>(this.urlAPI).execute()
	}

	create(payload: CreateDto<T>): Promise<T> {
		return this.httpClient.post<T>(this.urlAPI).body(payload).execute()
	}

	update(id: string, entity: UpdateDto<T>): Promise<T> {
		return this.httpClient.put<T>(this.urlAPI).body(entity).execute()
	}

	delete(id: string): Promise<void> {
		return this.httpClient.delete<void>(this.urlAPI).execute()
	}
}
