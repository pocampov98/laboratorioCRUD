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

    @GetMapping("/")
    @PreAuthorize("hasAnyRole('USER', 'SUPER_ADMIN')")
    public List<CategoriaDTO> listarCategorias(){
        return categoriaService.listarCategorias();
    }

    @GetMapping("/buscar")
    @PreAuthorize("hasAnyRole('USER', 'SUPER_ADMIN')")
    public CategoriaDTO buscarCategoria(@RequestParam(name = "nombre") String nombreCategoria){
        return categoriaService.buscarCategoriaPorNombre(nombreCategoria);
    }

    @PostMapping("/")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public CategoriaDTO crearCategoria (@RequestBody Categoria unaCategoria){
        return categoriaService.crearCategoria(unaCategoria);
    }

    @PatchMapping("/actualizar")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public CategoriaDTO actualizarCategoria(@RequestBody Categoria unCategoria){
        return categoriaService.actualizarCategoria(unCategoria);
    }

    @DeleteMapping("/eliminar")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public String eliminarCategoria(@RequestParam(name = "id") Long idCategoria){
//        List<Producto> productos = productoService.buscarProductosPorCategoria(idCategoria);
//        if(!productos.isEmpty()){
//            return "No se puede eliminar la categoria con el ID proporcionado porque existen productos asociados a ella.";
//        }
        return categoriaService.eliminarCategoria(idCategoria);
    }
}
