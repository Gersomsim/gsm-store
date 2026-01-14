export interface IMapperAPI<Domain, DTO> {
	toModel(data: DTO): Domain
	toDTO(data: Domain): DTO
}
