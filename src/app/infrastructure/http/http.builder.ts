import { INotification } from '../libraries/interfaces'

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

export interface HTTPError {
	message: string
	status?: number
	code?: string
	details?: any
}

export class HttpBuilder<T> {
	private _url: string = ''
	private _method: Method = 'GET'
	private _body?: Record<string, any>
	private _filters?: Record<string, string>

	constructor(private readonly notification: INotification) {}

	url(url: string): this {
		this._url = url
		return this
	}

	method(method: Method): this {
		this._method = method
		return this
	}

	body(body: any): this {
		this._body = body
		return this
	}

	filters(filters: Record<string, string>): this {
		this._filters = filters
		return this
	}

	async execute(): Promise<T> {
		const url = new URL(this._url)
		// Query parameters
		if (this._filters) {
			Object.keys(this._filters).forEach(key => {
				url.searchParams.set(key, this._filters![key])
			})
		}
		//Headers
		const headers = new Headers()
		headers.set('Content-Type', 'application/json')
		headers.set('access-control-allow-origin', '*')
		//options
		const options: RequestInit = {
			method: this._method,
			headers: headers,
		}
		//body
		if (this._body && ['POST', 'PUT', 'PATCH'].includes(this._method)) {
			options.body = JSON.stringify(this._body)
		}
		try {
			const response = await fetch(url, options)
			const resp = await response.json()
			if (response.ok) {
				// Solo mostrar notificación en operaciones de escritura
				if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(this._method)) {
					this.notification.success(resp.message || 'Operación exitosa')
				}
				return resp
			} else {
				// Lanzar error para que sea capturado por el adapter
				const error: HTTPError = {
					message: resp.http?.message || 'Error en la operación',
					status: response.status,
					code: resp.http?.code,
					details: resp.http?.details,
				}

				this.handleHTTPError(error)
				throw error
			}
		} catch (error) {
			throw error
		}
	}
	private handleHTTPError(error: any) {
		switch (error.status) {
			case 400:
				this.notification.error(error.message || 'Datos inválidos')
				break
			case 401:
				this.notification.error('No autorizado. Por favor, inicia sesión nuevamente')
				break
			case 403:
				this.notification.error('No tienes permisos para realizar esta acción')
				break
			case 404:
				this.notification.error('Recurso no encontrado')
				break
			case 409:
				this.notification.error(error.message || 'Conflicto con el estado actual')
				break
			case 422:
				this.notification.error('Datos de entrada no válidos')
				break
			case 500:
				this.notification.error('Error interno del servidor')
				break
			default:
				this.notification.error(error.message || 'Error en la operación')
		}
	}
}
