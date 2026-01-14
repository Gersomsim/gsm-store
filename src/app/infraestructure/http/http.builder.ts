type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

export class HttpBuilder<T> {
	private _url: string = ''
	private _method: Method = 'GET'
	private _body?: Record<string, any>
	private _filters?: Record<string, string>

	constructor() {}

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
		//options
		const options: RequestInit = {
			method: this._method,
			headers: headers,
			credentials: 'include',
		}
		//body
		if (this._body && ['POST', 'PUT', 'PATCH'].includes(this._method)) {
			options.body = JSON.stringify(this._body)
		}
		try {
			const response = await fetch(url, options)
			const resp = await response.json()
			return resp
		} catch (error) {
			throw error
		}
	}
}
