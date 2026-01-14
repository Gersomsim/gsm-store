type CalculateKeys = 'rating' | 'date'

export type CreateDto<T> = Omit<T, CalculateKeys>
export type UpdateDto<T> = Partial<Omit<T, CalculateKeys>>
