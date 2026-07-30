package com.pabloocampo.laboratoriocrud.service;

import com.pabloocampo.laboratoriocrud.mapper.CategoriaMapper;
import com.pabloocampo.laboratoriocrud.model.dto.CategoriaDTO;
import com.pabloocampo.laboratoriocrud.model.entity.Categoria;
import com.pabloocampo.laboratoriocrud.model.entity.Producto;
import com.pabloocampo.laboratoriocrud.repository.CategoriaRepository;
import com.pabloocampo.laboratoriocrud.repository.ProductoRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class CategoriaService {
    private final CategoriaRepository categoriaRepository;
    private final CategoriaMapper categoriaMapper;
    private final ProductoRepository productoRepository;

    public CategoriaService(CategoriaRepository categoriaRepository, CategoriaMapper categoriaMapper, ProductoRepository productoRepository) {
        this.categoriaRepository = categoriaRepository;
        this.categoriaMapper = categoriaMapper;
        this.productoRepository = productoRepository;
    }

    public CategoriaDTO crearCategoria(CategoriaDTO unaCategoria){
        Categoria nuevaCategoria = new Categoria();
        nuevaCategoria.setNombre(unaCategoria.getNombre());
        nuevaCategoria.setDescripcion(unaCategoria.getDescripcion());
        return categoriaMapper.categoriaToDTO(categoriaRepository.save(nuevaCategoria));
    }

    public List<CategoriaDTO> listarCategorias(){
        List<Categoria> categorias = categoriaRepository.findAll();
        List<CategoriaDTO> categoriasDTO = new ArrayList<>();

        for (Categoria categoria : categorias) {
            categoriasDTO.add(categoriaMapper.categoriaToDTO(categoria));
        }

        return categoriasDTO;
    }

    public CategoriaDTO buscarCategoriaPorNombre(String nombreCategoria){
        return categoriaMapper.categoriaToDTO(categoriaRepository.findByNombreIgnoreCase(nombreCategoria).get());
    }

    public CategoriaDTO buscarCategoriaPorId(Long idCategoria){
        return categoriaMapper.categoriaToDTO(categoriaRepository.findById(idCategoria).get());
    }

    public CategoriaDTO guardarCategoria(CategoriaDTO unCategoria){
        Optional<Categoria> categoria = categoriaRepository.findById(unCategoria.getId());

        if(categoria.isEmpty()){
            return crearCategoria(unCategoria);
        } else {
            return actualizarCategoria(unCategoria);
        }
    }

    public CategoriaDTO actualizarCategoria(CategoriaDTO unCategoria){
        Optional<Categoria> categoria = categoriaRepository.findById(unCategoria.getId());

        if(categoria.isEmpty()){
            return null;
        }
        categoria.get().setNombre(unCategoria.getNombre());
        categoria.get().setDescripcion(unCategoria.getDescripcion());
        categoriaRepository.save(categoria.get());

        return categoriaMapper.categoriaToDTO(categoria.get());
    }

    public String eliminarCategoria(Long idCategoria){

        Optional<Categoria> categoria = categoriaRepository.findById(idCategoria);

        if(categoria.isEmpty()){
            return "No existe una categoria con el ID proporcionado.";
        }

        List<Producto> productos = productoRepository.findAllByCategoria_Id(idCategoria);
        if(!productos.isEmpty()){
            return "No se puede eliminar la categoria con el ID proporcionado porque existen productos asociados a ella.";
        }

        categoriaRepository.deleteById(idCategoria);
        categoria = categoriaRepository.findById(idCategoria);

        if(categoria.isEmpty()){
            return "La categoria fue eliminada.";
        } else {
            return "Ocurrio un error al elminar la categoria.";
        }

    }
}
