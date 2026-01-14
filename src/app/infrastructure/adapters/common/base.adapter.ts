import { BaseRepository } from '@domain/repositories'

import { CreateDto, IMapperAPI, UpdateDto } from '../../dto'
import { HttpClient } from '../../http/http.client'

export abstract class BaseAdapter<T, D = any> implements BaseRepository<T> {
	private API = ''
	private urlAPI: string

	constructor(
		private readonly path: string,
		private readonly httpClient: HttpClient,
		private readonly mapper: IMapperAPI<T, D>,
	) {
		this.urlAPI = `${this.API}/${this.path}`
	}

	async getAll(filter?: any): Promise<T[]> {
		const resp = await this.httpClient.get<D[]>(this.urlAPI).filters(filter).execute()
		return resp.map(item => this.mapper.toModel(item))
	}

	async getOne(id: string): Promise<T> {
		const resp = await this.httpClient.get<D>(this.urlAPI).execute()
		return this.mapper.toModel(resp)
	}

	async create(payload: CreateDto<T>): Promise<T> {
		const body = this.mapper.toDTO(payload as any)
		const resp = await this.httpClient.post<D>(this.urlAPI).body(body).execute()
		return this.mapper.toModel(resp)
	}

	async update(id: string, entity: UpdateDto<T>): Promise<T> {
		const body = this.mapper.toDTO(entity as any)
		const resp = await this.httpClient.put<D>(this.urlAPI).body(body).execute()
		return this.mapper.toModel(resp)
	}

	async delete(id: string): Promise<void> {
		return this.httpClient.delete<void>(this.urlAPI).execute()
	}
}
