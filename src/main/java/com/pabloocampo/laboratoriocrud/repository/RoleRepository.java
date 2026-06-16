package com.pabloocampo.laboratoriocrud.repository;

import com.pabloocampo.laboratoriocrud.model.entity.Role;
import com.pabloocampo.laboratoriocrud.model.seeder.RoleEnum;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RoleRepository extends CrudRepository<Role, Integer> {
    Optional<Role> findByName(RoleEnum name);
}
