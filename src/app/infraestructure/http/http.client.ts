import { Injectable } from '@angular/core'

import { HttpBuilder } from './http.builder'

@Injectable({
	providedIn: 'root',
})
export class HttpClient {
	get<T>(url: string): HttpBuilder<T> {
		return new HttpBuilder<T>().url(url)
	}

	post<T>(url: string): HttpBuilder<T> {
		return new HttpBuilder<T>().url(url).method('POST')
	}

	put<T>(url: string): HttpBuilder<T> {
		return new HttpBuilder<T>().url(url).method('PUT')
	}

	delete<T>(url: string): HttpBuilder<T> {
		return new HttpBuilder<T>().url(url).method('DELETE')
	}

	patch<T>(url: string): HttpBuilder<T> {
		return new HttpBuilder<T>().url(url).method('PATCH')
	}
}
