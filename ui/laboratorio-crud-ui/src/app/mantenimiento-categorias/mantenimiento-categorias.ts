import { Component, signal, computed, inject } from '@angular/core';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DestroyRef } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CategoriaDto } from '../mantenimiento-categorias/categoria-dto';
import { CategoriaService } from '../mantenimiento-categorias/categoria-service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ActualizarCategoria } from '../actualizar-categoria/actualizar-categoria';
import { AuthService } from '../auth/auth';
import { ErrorHandlerService } from '../error-handler';

@Component({
  selector: 'app-mantenimiento-categorias',
  imports: [MatTableModule, ActualizarCategoria, MatIconModule, MatButtonModule],
  templateUrl: './mantenimiento-categorias.html',
  styleUrls: ['./mantenimiento-categorias.css', '../app.css'],
})
export class MantenimientoCategorias {
  private categoriaService = inject(CategoriaService);
  private destroyRef = inject(DestroyRef);
  private _snackBar = inject(MatSnackBar);
  private authService = inject(AuthService);
  private errorHandler = inject(ErrorHandlerService);

  protected readonly isSuperAdmin = computed(() => this.authService.hasRole('SUPER_ADMIN'));

  selectedCategoria = signal<CategoriaDto | null>(null);

  editar(categoria: CategoriaDto) {
    this.selectedCategoria.set({ ...categoria });
  }

  protected readonly displayedColumns = computed(() => {
    const columns = ['id', 'nombre', 'descripcion'];

    if (this.isSuperAdmin()) {
      columns.push('actions');
    }

    return columns;
  });

  dataSource = new MatTableDataSource<CategoriaDto>([]);

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.categoriaService
      .listar()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (respuesta) => {
          this.dataSource.data = respuesta;
        },
        error: (error: HttpErrorResponse) => {
          this.errorHandler.handle(error);
        },
      });
  }

  eliminar(id: number) {
    this.categoriaService
      .eliminar(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (respuesta) => {
          this._snackBar.open(respuesta, 'Cerrar');
          this.cargarCategorias();
        },
        error: (error: HttpErrorResponse) => {
          console.log(error);
          this.errorHandler.handle(error);
        },
      });
  }
}
