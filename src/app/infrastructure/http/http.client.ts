import { Injectable, inject } from '@angular/core'

import { NotificationLib } from '../libraries'
import { HttpBuilder } from './http.builder'

@Injectable({
	providedIn: 'root',
})
export class HttpClient {
	private readonly _notification = inject(NotificationLib)

	get<T>(url: string): HttpBuilder<T> {
		return new HttpBuilder<T>(this._notification).url(url)
	}

	post<T>(url: string): HttpBuilder<T> {
		return new HttpBuilder<T>(this._notification).url(url).method('POST')
	}

	put<T>(url: string): HttpBuilder<T> {
		return new HttpBuilder<T>(this._notification).url(url).method('PUT')
	}

	delete<T>(url: string): HttpBuilder<T> {
		return new HttpBuilder<T>(this._notification).url(url).method('DELETE')
	}

	patch<T>(url: string): HttpBuilder<T> {
		return new HttpBuilder<T>(this._notification).url(url).method('PATCH')
	}
}
