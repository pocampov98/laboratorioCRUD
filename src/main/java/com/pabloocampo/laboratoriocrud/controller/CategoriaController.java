package com.pabloocampo.laboratoriocrud.controller;

import com.pabloocampo.laboratoriocrud.model.dto.CategoriaDTO;
import com.pabloocampo.laboratoriocrud.model.entity.Categoria;
import com.pabloocampo.laboratoriocrud.model.entity.Producto;
import com.pabloocampo.laboratoriocrud.service.CategoriaService;
import com.pabloocampo.laboratoriocrud.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categoria")
public class CategoriaController {

    @Autowired
    private final CategoriaService categoriaService;
    private final ProductoService productoService;

    public CategoriaController(CategoriaService categoriaService, ProductoService productoService) {
        this.categoriaService = categoriaService;
        this.productoService = productoService;
    }

    @GetMapping("/listar")
    @PreAuthorize("hasAnyRole('USER', 'SUPER_ADMIN')")
    public List<CategoriaDTO> listarCategorias(){
        return categoriaService.listarCategorias();
    }

    @GetMapping("/buscar")
    @PreAuthorize("hasAnyRole('USER', 'SUPER_ADMIN')")
    public CategoriaDTO buscarCategoria(@RequestParam(name = "id") long id){
        return categoriaService.buscarCategoriaPorId(id);
    }

    @PostMapping("/crear")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public CategoriaDTO crearCategoria (@RequestBody CategoriaDTO unaCategoria){
        return categoriaService.crearCategoria(unaCategoria);
    }

    @PostMapping("/guardar")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public CategoriaDTO guardarCategoria (@RequestBody CategoriaDTO unaCategoria){
        return categoriaService.guardarCategoria(unaCategoria);
    }

    @PatchMapping("/actualizar")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public CategoriaDTO actualizarCategoria(@RequestBody CategoriaDTO unCategoria){
        return categoriaService.actualizarCategoria(unCategoria);
    }

    @DeleteMapping("/eliminar")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public String eliminarCategoria(@RequestParam(name = "id") Long idCategoria){
        return categoriaService.eliminarCategoria(idCategoria);
    }
}
