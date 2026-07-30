package com.pabloocampo.laboratoriocrud.controller;

import com.pabloocampo.laboratoriocrud.auth.AuthenticationService;
import com.pabloocampo.laboratoriocrud.auth.JwtService;
import com.pabloocampo.laboratoriocrud.mapper.UsuarioMapper;
import com.pabloocampo.laboratoriocrud.model.dto.ProductoDTO;
import com.pabloocampo.laboratoriocrud.model.dto.UsuarioDTO;
import com.pabloocampo.laboratoriocrud.model.entity.Producto;
import com.pabloocampo.laboratoriocrud.model.entity.Role;
import com.pabloocampo.laboratoriocrud.model.entity.Usuario;
import com.pabloocampo.laboratoriocrud.model.seeder.RoleEnum;
import com.pabloocampo.laboratoriocrud.login.LoginResponse;
import com.pabloocampo.laboratoriocrud.repository.RoleRepository;
import com.pabloocampo.laboratoriocrud.repository.UserRepository;
import jakarta.persistence.PreRemove;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RequestMapping("/auth")
@RestController
public class AuthController {


    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UsuarioMapper usuarioMapper;



    private final AuthenticationService authenticationService;
    private final JwtService jwtService;

    public AuthController(JwtService jwtService, AuthenticationService authenticationService) {
        this.jwtService = jwtService;
        this.authenticationService = authenticationService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticate(@RequestBody Usuario user) {
        try {
            Usuario authenticatedUser = authenticationService.authenticate(user);
            String jwtToken = jwtService.generateToken(authenticatedUser);

            LoginResponse loginResponse = new LoginResponse();
            loginResponse.setToken(jwtToken);
            loginResponse.setExpiresIn(jwtService.getExpirationTime());
            loginResponse.setAuthUser(authenticatedUser);

            return ResponseEntity.ok(loginResponse);

        } catch (UsernameNotFoundException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Usuario no encontrado"));
        } catch (BadCredentialsException ex) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Correo o contraseña incorrectos"));
        }
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody Usuario user) {
        Optional<Usuario> existingUser = userRepository.findByEmail(user.getEmail());
        if (existingUser.isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("Correo no disponible");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        Optional<Role> optionalRole = roleRepository.findByName(RoleEnum.USER);

        if (optionalRole.isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Rol no encontrado");
        }
        user.setRole(optionalRole.get());
        Usuario savedUser = userRepository.save(user);
        return ResponseEntity.ok(savedUser);
    }

    @GetMapping("/listar")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public ResponseEntity<?> listarUsuarios() {
        List<Usuario> usuarios = userRepository.findAll();

        return ResponseEntity.ok(usuarioMapper.usuariosToDto(usuarios));
    }

}