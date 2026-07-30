package com.pabloocampo.laboratoriocrud.model.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UsuarioDTO {
    private Long id;
    private String name;
    private String lastname;
    private String email;
    private String password;
    private String role;
}
