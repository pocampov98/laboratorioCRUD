package com.pabloocampo.laboratoriocrud.mapper;

import com.pabloocampo.laboratoriocrud.model.dto.CategoriaDTO;
import com.pabloocampo.laboratoriocrud.model.entity.Categoria;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface CategoriaMapper {
    CategoriaMapper INSTANCE = Mappers.getMapper(CategoriaMapper.class);
    CategoriaDTO categoriaToDTO(Categoria categoria);
}
