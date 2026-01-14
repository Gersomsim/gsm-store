import { environment } from '@envs/environment'

import { BaseRepository } from '@domain/repositories'

import { CreateDto, IMapperAPI, UpdateDto } from '../../dto'
import { HttpClient } from '../../http/http.client'

export abstract class BaseAdapter<T, D = any> implements BaseRepository<T> {
	private API = environment.apiUrl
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
		const url = `${this.urlAPI}/${id}`
		const resp = await this.httpClient.get<D>(url).execute()
		return this.mapper.toModel(resp)
	}

	async create(payload: CreateDto<T>): Promise<T> {
		const body = this.mapper.toDTO(payload as any)
		const resp = await this.httpClient.post<D>(this.urlAPI).body(body).execute()
		return this.mapper.toModel(resp)
	}

	async update(id: string, entity: UpdateDto<T>): Promise<T> {
		const url = `${this.urlAPI}/${id}`
		const body = this.mapper.toDTO(entity as any)
		const resp = await this.httpClient.put<D>(url).body(body).execute()
		return this.mapper.toModel(resp)
	}

	async delete(id: string): Promise<void> {
		const url = `${this.urlAPI}/${id}`
		return this.httpClient.delete<void>(url).execute()
	}
}
