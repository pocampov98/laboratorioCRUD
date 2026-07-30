import { Component, inject, signal, input, effect } from '@angular/core';
import { ProductoDto } from '../mantenimiento-productos/producto';
import { ProductoService } from '../mantenimiento-productos/producto-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DestroyRef } from '@angular/core';
import { form, required, submit, FormField, min } from '@angular/forms/signals';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { computed } from '@angular/core';
import { output } from '@angular/core';
import { CategoriaDto } from '../mantenimiento-categorias/categoria-dto';
import { CategoriaService } from '../mantenimiento-categorias/categoria-service';
import { ErrorHandlerService } from '../error-handler';

@Component({
  selector: 'app-actualizar-producto',
  standalone: true,
  imports: [FormField, MatInputModule, MatFormFieldModule, MatButtonModule, MatSelectModule],
  templateUrl: './actualizar-producto.html',
  styleUrls: ['./actualizar-producto.css', '../app.css'],
})
export class ActualizarProducto {
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);
  private destroyRef = inject(DestroyRef);
  private _snackBar = inject(MatSnackBar);
  private errorHandler = inject(ErrorHandlerService);

  resetRequested = output<void>();
  guardado = output<void>();

  producto = input<ProductoDto | null>(null);
  categorias = signal<CategoriaDto[]>([]);

  productoRequest = signal<ProductoDto>({
    id: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    cantidadEnStock: 0,
    categoria: 0,
  });

  actualizarForm = form(this.productoRequest, (fieldPath) => {
    required(fieldPath.nombre, { message: 'Este campo es requerido.' });
    required(fieldPath.descripcion, { message: 'Este campo es requerido.' });

    required(fieldPath.precio, { message: 'Este campo es requerido.' });
    min(fieldPath.precio, 0, {
      message: 'El precio debe ser mayor o igual a 0.',
    });

    required(fieldPath.cantidadEnStock, {
      message: 'Este campo es requerido.',
    });
    min(fieldPath.cantidadEnStock, 0, {
      message: 'La cantidad en stock debe ser mayor o igual a 0.',
    });

    required(fieldPath.categoria, { message: 'Este campo es requerido.' });
  });

  descripcionFormulario = computed(() => {
    const producto = this.producto();

    return producto
      ? `Editando producto #${producto.id}. Presiona limpiar formulario para crear un nuevo producto.`
      : 'Crea un nuevo producto o selecciona un producto de la lista para editarlo.';
  });

  limpiarForm(): void {
    this.productoRequest.set({
      id: 0,
      nombre: '',
      descripcion: '',
      precio: 0,
      cantidadEnStock: 0,
      categoria: 0,
    });
    this.actualizarForm().reset();
    this.resetRequested.emit();
  }

  constructor() {
    effect(() => {
      const p = this.producto();

      if (!p) return;

      this.productoRequest.set({
        ...p,
      });
    });
    this.categoriaService.listar().subscribe({
      next: (categorias) => this.categorias.set(categorias),
    });
  }

  onSubmit(event: Event): void {
    event.preventDefault();

    const isValid = this.actualizarForm().valid();
    if (!isValid) {
      return;
    }

    submit(this.actualizarForm, async () => {
      this.productoService
        .guardar(this.productoRequest())
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (respuesta) => {
            this._snackBar.open('Producto guardado!', 'Cerrar');
            this.guardado.emit();
            this.limpiarForm();
          },
          error: (error: HttpErrorResponse) => {
            this.errorHandler.handle(error);
          },
        });
    });
  }
}
