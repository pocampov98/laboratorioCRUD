package com.pabloocampo.laboratoriocrud.service;

import com.pabloocampo.laboratoriocrud.mapper.ProductoMapper;
import com.pabloocampo.laboratoriocrud.model.dto.ProductoDTO;
import com.pabloocampo.laboratoriocrud.model.entity.Categoria;
import com.pabloocampo.laboratoriocrud.model.entity.Producto;
import com.pabloocampo.laboratoriocrud.repository.CategoriaRepository;
import com.pabloocampo.laboratoriocrud.repository.ProductoRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ProductoService {

    private final ProductoRepository productoRepository;
    private final ProductoMapper productoMapper;
    private final CategoriaRepository categoriaRepository;

    public ProductoService(ProductoRepository productoRepository, CategoriaRepository categoriaRepository, ProductoMapper productoMapper) {
        this.productoRepository = productoRepository;
        this.categoriaRepository = categoriaRepository;
        this.productoMapper = productoMapper;
    }

    public ProductoDTO crearProducto(ProductoDTO unProducto){
        Producto nuevoProducto =  new Producto();
        nuevoProducto.setNombre(unProducto.getNombre());
        nuevoProducto.setDescripcion(unProducto.getDescripcion());
        nuevoProducto.setPrecio(unProducto.getPrecio());
        nuevoProducto.setCantidadEnStock(unProducto.getCantidadEnStock());

        if(unProducto.getCategoria() != 0){
            long idProducto = productoRepository.save(nuevoProducto).getId();
            return asociarCategoriaProducto(idProducto, unProducto.getCategoria());
        }

        return productoMapper.productoToDTO(productoRepository.save(nuevoProducto));
    }

    public ProductoDTO guardarProducto(ProductoDTO unProducto){
        Optional<Producto> producto = productoRepository.findById(unProducto.getId());

        if(producto.isEmpty()){
            return crearProducto(unProducto);
        } else {
            return actualizarProducto(unProducto);
        }
    }

    public List<ProductoDTO> listarProductos(){
        List<Producto> productos = productoRepository.findAll();
        List<ProductoDTO> productosDTO = new ArrayList<>();

        for (Producto producto : productos) {
            productosDTO.add(productoMapper.productoToDTO(producto));
        }

        return productosDTO;
    }

    public Optional<Producto> buscarProductoPorId(Long idProducto){
        return productoRepository.findById(idProducto);
    }

    public List<Producto> buscarProductosPorCategoria(Long idCategoria){
        return productoRepository.findAllByCategoria_Id(idCategoria);
    }

    public ProductoDTO actualizarProducto(ProductoDTO unProducto){
        Optional<Producto> producto = productoRepository.findById(unProducto.getId());

        if(producto.isEmpty()){
            return null;
        }
        producto.get().setNombre(unProducto.getNombre());
        producto.get().setDescripcion(unProducto.getDescripcion());
        producto.get().setPrecio(unProducto.getPrecio());
        producto.get().setCantidadEnStock(unProducto.getCantidadEnStock());


        if(unProducto.getCategoria() != 0){
            asociarCategoriaProducto(unProducto.getId(), unProducto.getCategoria());
        }

        productoRepository.save(producto.get());

        return productoMapper.productoToDTO(producto.get());
    }

    public String eliminarProducto(Long idProducto){

        Optional<Producto> producto = productoRepository.findById(idProducto);

        if(producto.isEmpty()){
            return "No existe un producto con el ID proporcionado.";
        }

        productoRepository.deleteById(idProducto);

        producto = productoRepository.findById(idProducto);

        if(producto.isEmpty()){
            return "El producto fue eliminado.";
        } else {
            return "Ocurrio un error al elminar el producto.";
        }

    }

    public ProductoDTO asociarCategoriaProducto(Long idProducto, Long idCategoria){
        Optional<Producto> producto = productoRepository.findById(idProducto);
        Optional<Categoria> categoria = categoriaRepository.findById(idCategoria);

        if(producto.isEmpty() || categoria.isEmpty()){
            return null;
        }
        producto.get().setCategoria(categoria.get());
        productoRepository.save(producto.get());

        return productoMapper.productoToDTO(producto.get());
    }
}
