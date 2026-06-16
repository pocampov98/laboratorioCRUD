package com.pabloocampo.laboratoriocrud.repository;

import com.pabloocampo.laboratoriocrud.model.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<Usuario, Long>  {
    @Query("SELECT u FROM Usuario u WHERE LOWER(u.name) LIKE %?1%")
    List<Usuario> findUsersWithCharacterInName(String character);

    @Query("SELECT u FROM Usuario u WHERE u.name = ?1")
    Optional<Usuario> findByName(String name);

    Optional<Usuario> findByLastname(String lastname);

    Optional<Usuario> findByEmail(String email);
}
