import { Component, inject, signal, input, effect } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DestroyRef } from '@angular/core';
import { form, required, submit, FormField } from '@angular/forms/signals';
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
  selector: 'app-actualizar-categoria',
  imports: [FormField, MatInputModule, MatFormFieldModule, MatButtonModule, MatSelectModule],
  templateUrl: './actualizar-categoria.html',
  styleUrls: ['./actualizar-categoria.css', '../app.css'],
})
export class ActualizarCategoria {
  private categoriaService = inject(CategoriaService);
  private destroyRef = inject(DestroyRef);
  private _snackBar = inject(MatSnackBar);
  private errorHandler = inject(ErrorHandlerService);

  resetRequested = output<void>();
  guardado = output<void>();

  categoria = input<CategoriaDto | null>(null);

  categoriaRequest = signal<CategoriaDto>({
    id: 0,
    nombre: '',
    descripcion: '',
  });

  actualizarForm = form(this.categoriaRequest, (fieldPath) => {
    required(fieldPath.nombre, { message: 'Este campo es requerido.' });
    required(fieldPath.descripcion, { message: 'Este campo es requerido.' });
  });

  descripcionFormulario = computed(() => {
    const categoria = this.categoria();

    return categoria
      ? `Editando categoria #${categoria.id}. Presiona limpiar formulario para crear una nueva categoria.`
      : 'Crea una nueva categoria o selecciona una categoria de la lista para editarla.';
  });

  limpiarForm(): void {
    this.categoriaRequest.set({
      id: 0,
      nombre: '',
      descripcion: '',
    });
    this.actualizarForm().reset();
    this.resetRequested.emit();
  }

  constructor() {
    effect(() => {
      const c = this.categoria();

      if (!c) return;

      this.categoriaRequest.set({
        ...c,
      });
    });
  }

  onSubmit(event: Event): void {
    event.preventDefault();

    const isValid = this.actualizarForm().valid();
    if (!isValid) {
      return;
    }

    submit(this.actualizarForm, async () => {
      this.categoriaService
        .guardar(this.categoriaRequest())
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (respuesta) => {
            console.log(respuesta);
            this._snackBar.open('Categoria guardada!', 'Cerrar');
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
