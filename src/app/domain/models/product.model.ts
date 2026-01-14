interface Rating {
	rate: number
	count: number
}

export class Product {
	id!: string
	title!: string
	price!: number
	description!: string
	category!: string
	image!: string
	rating!: Rating

	constructor(data: Partial<Product>) {
		Object.assign(this, data)
	}
}
