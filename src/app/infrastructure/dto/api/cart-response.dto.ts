export interface ICartProductResponseDto {
    productId: number
    quantity: number
}

export interface ICartResponseDto {
    id: number
    userId: number
    date: string
    products: ICartProductResponseDto[]
}
