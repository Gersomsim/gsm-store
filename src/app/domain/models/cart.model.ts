export interface CartProduct {
    productId: number
    quantity: number
}

export class Cart {
    id!: number
    userId!: number
    date!: Date
    products!: CartProduct[]

    constructor(data: Partial<Cart>) {
        Object.assign(this, data)
    }
}
