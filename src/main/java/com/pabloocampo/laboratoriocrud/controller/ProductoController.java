package com.pabloocampo.laboratoriocrud.controller;

import com.pabloocampo.laboratoriocrud.model.dto.ProductoDTO;
import com.pabloocampo.laboratoriocrud.model.entity.Producto;
import com.pabloocampo.laboratoriocrud.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/producto")
public class ProductoController {

    @Autowired
    private final ProductoService productoService;

    public ProductoController(ProductoService productoService) {
        this.productoService = productoService;
    }

    @GetMapping("/")
    @PreAuthorize("hasAnyRole('USER', 'SUPER_ADMIN')")
    public List<ProductoDTO> listarProductos(){
        return productoService.listarProductos();
    }

    @PostMapping("/")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public ProductoDTO crearProducto (@RequestBody Producto unProducto){
        return productoService.crearProducto(unProducto);
    }

    @PatchMapping("/actualizar")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public ProductoDTO actualizarProducto(@RequestBody Producto unProducto){
        return productoService.actualizarProducto(unProducto);
    }

    @PatchMapping("/asociarcategoria")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public ProductoDTO asociarCategoriaProducto(Long idProducto, Long idCategoria){
        return productoService.asociarCategoriaProducto(idProducto,idCategoria);
    }

    @DeleteMapping("/eliminar")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN')")
    public String eliminarProducto(@RequestParam(name = "id") Long idProducto){
        return productoService.eliminarProducto(idProducto);
    }
}
