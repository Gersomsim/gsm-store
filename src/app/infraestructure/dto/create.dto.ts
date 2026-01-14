type CalculateKeys = 'id'

export type CreateDto<T> = Omit<T, CalculateKeys>
export type UpdateDto<T> = Partial<Omit<T, CalculateKeys>>
