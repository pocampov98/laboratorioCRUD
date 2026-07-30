package com.pabloocampo.laboratoriocrud.mapper;

import com.pabloocampo.laboratoriocrud.model.dto.UsuarioDTO;
import com.pabloocampo.laboratoriocrud.model.entity.Usuario;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UsuarioMapper {
    UsuarioMapper INSTANCE = Mappers.getMapper(UsuarioMapper.class);

    @Mapping(target = "role", source = "role.name")
    UsuarioDTO usuarioToDTO(Usuario usuario);

    List<UsuarioDTO> usuariosToDto(List<Usuario> usuarios);
}
