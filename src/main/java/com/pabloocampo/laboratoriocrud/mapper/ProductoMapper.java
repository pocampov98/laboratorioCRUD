package com.pabloocampo.laboratoriocrud.mapper;

import com.pabloocampo.laboratoriocrud.model.dto.ProductoDTO;
import com.pabloocampo.laboratoriocrud.model.entity.Categoria;
import com.pabloocampo.laboratoriocrud.model.entity.Producto;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface ProductoMapper {
    ProductoMapper INSTANCE = Mappers.getMapper(ProductoMapper.class);
    @Mapping(target = "categoria", source = "categoria", defaultValue = "0L")
    ProductoDTO productoToDTO(Producto producto);

    default Long map(Categoria value){
        return value.getId();
    }

}
