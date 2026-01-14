export interface CartProductFormDto {
    productId: number
    quantity: number
}

export interface CartFormDto {
    id: number
    userId: number
    date: Date
    products: CartProductFormDto[]
}
