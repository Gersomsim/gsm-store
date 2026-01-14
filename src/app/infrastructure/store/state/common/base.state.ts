import { Signal, WritableSignal, computed, signal } from '@angular/core'

export interface IStateconfig {
	storable?: boolean
	storageKey: string
	pluralStorageKey?: string
}

export interface IBaseState<T> {
	item: Signal<T | null>
	items: Signal<T[]>
	loading: Signal<boolean>
	error: Signal<string | null>
}

export abstract class BaseState<T> implements IBaseState<T> {
	// Signals privados
	private readonly _item: WritableSignal<T | null>
	private readonly _items: WritableSignal<T[]>
	private readonly _loading: WritableSignal<boolean>
	private readonly _error: WritableSignal<string | null>
	// Signals publicos
	public readonly item: Signal<T | null>
	public readonly items: Signal<T[]>
	public readonly loading: Signal<boolean>
	public readonly error: Signal<string | null>
	//Computed signals utils
	public readonly hasError = computed(() => this.error() !== null)
	public readonly isEmpty = computed(() => this.items().length === 0)
	public readonly hasItem = computed(() => this.item() !== null)
	public readonly itemCount = computed(() => this.items().length)
	public readonly isReady = computed(() => !this.loading() && !this.hasError())

	private readonly storageKey: string
	private readonly storageKeyPlural: string

	constructor(private readonly config: IStateconfig) {
		// Estado inicial del objeto
		this._item = signal<T | null>(null)
		this._items = signal<T[]>([])
		this._loading = signal<boolean>(false)
		this._error = signal<string | null>(null)
		// exposicion
		this.item = this._item.asReadonly()
		this.items = this._items.asReadonly()
		this.loading = this._loading.asReadonly()
		this.error = this._error.asReadonly()

		this.storageKey = config.storageKey
		this.storageKeyPlural = config.pluralStorageKey || this.pluralize(config.storageKey)

		if (this.config.storable) {
			this.loadFromStorage()
		}
	}

	public setItem(item: T) {
		this._item.set(item)
		if (this.config.storable) {
			this.saveToStorage(this.storageKey, item)
		}
	}
	public setItems(items: T[]) {
		this._items.set(items)
		if (this.config.storable) {
			this.saveToStorage(this.storageKeyPlural, items)
		}
	}
	public addItem(item: T) {
		this._items.update(items => [...items, item])
		if (this.config.storable) {
			this.saveToStorage(this.storageKeyPlural, this.items())
		}
	}
	public updateItem(predicate: (item: T) => boolean, updates: Partial<T>): void {
		this._items.update(items => items.map(item => (predicate(item) ? { ...item, ...updates } : item)))
		if (this.config.storable) {
			this.saveToStorage(this.storageKeyPlural, this._items())
		}
	}
	public removeItem(predicate: (item: T) => boolean): void {
		this._items.update(items => items.filter(item => !predicate(item)))
		if (this.config.storable) {
			this.saveToStorage(this.storageKeyPlural, this._items())
		}
	}

	public setLoading(loading: boolean) {
		this._loading.set(loading)
	}

	public setError(error: string | null) {
		this._error.set(error)
	}
	public clearError(): void {
		this._error.set(null)
	}

	public reset(): void {
		this._item.set(null)
		this._items.set([])
		this._loading.set(false)
		this._error.set(null)

		if (this.config.storable) {
			this.clearStorage()
		}
	}

	// Metodos de storage
	private saveToStorage<T>(storageKey: string, item: T) {
		localStorage.setItem(storageKey, JSON.stringify(item))
	}
	private clearStorage(): void {
		try {
			localStorage.removeItem(this.storageKey)
			localStorage.removeItem(this.storageKeyPlural)
		} catch (error) {
			console.error('Error clearing localStorage:', error)
		}
	}

	private loadFromStorage() {
		try {
			const itemData = localStorage.getItem(this.storageKey)
			const itemsData = localStorage.getItem(this.storageKeyPlural)
			if (itemData) {
				this._item.set(JSON.parse(itemData))
			}
			if (itemsData) {
				this._items.set(JSON.parse(itemsData))
			}
		} catch (error) {
			console.error('Error loading from storage:', error)
			this._error.set('Error al cargar datos del almacenamiento')
		}
	}
	// Utilidad para pluralizar (mejorable según necesidad)
	private pluralize(word: string): string {
		const rules: Record<string, string> = {
			y: 'ies',
			s: 'ses',
			x: 'xes',
			z: 'zes',
			ch: 'ches',
			sh: 'shes',
		}

		for (const [ending, plural] of Object.entries(rules)) {
			if (word.endsWith(ending)) {
				if (ending === 'y' && this.isVowel(word[word.length - 2])) {
					return word + 's'
				}
				return word.slice(0, -ending.length) + plural
			}
		}

		return word + 's'
	}

	private isVowel(char: string): boolean {
		return 'aeiouAEIOU'.includes(char)
	}
}
