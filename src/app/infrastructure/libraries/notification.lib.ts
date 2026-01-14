import { Injectable, inject } from '@angular/core'

import { ToastrService } from 'ngx-toastr'

import { INotification } from './interfaces'

@Injectable({
	providedIn: 'root',
})
export class NotificationLib implements INotification {
	private readonly _toastr = inject(ToastrService)

	success(message: string): void {
		this._toastr.success(message)
	}
	error(message: string): void {
		this._toastr.error(message)
	}
	info(message: string): void {
		this._toastr.info(message)
	}
	warning(message: string): void {
		this._toastr.warning(message)
	}
}
