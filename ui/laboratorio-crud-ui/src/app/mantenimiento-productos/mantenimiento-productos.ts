import { Component, signal, computed, OnInit, inject } from '@angular/core';
import { ProductoDto } from './producto';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { ProductoService } from './producto-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DestroyRef } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActualizarProducto } from '../actualizar-producto/actualizar-producto';
import { CategoriaDto } from '../mantenimiento-categorias/categoria-dto';
import { CategoriaService } from '../mantenimiento-categorias/categoria-service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../auth/auth';
import { ErrorHandlerService } from '../error-handler';

@Component({
  selector: 'app-mantenimiento-productos',
  imports: [MatTableModule, CurrencyPipe, ActualizarProducto, MatIconModule, MatButtonModule],
  templateUrl: './mantenimiento-productos.html',
  styleUrls: ['./mantenimiento-productos.css', '../app.css'],
})
export class MantenimientoProductos implements OnInit {
  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);
  private destroyRef = inject(DestroyRef);
  private _snackBar = inject(MatSnackBar);
  private errorHandler = inject(ErrorHandlerService);

  private authService = inject(AuthService);

  protected readonly isSuperAdmin = computed(() => this.authService.hasRole('SUPER_ADMIN'));

  selectedProducto = signal<ProductoDto | null>(null);
  categorias = signal<CategoriaDto[]>([]);

  categoriaMap = computed(() => {
    return new Map(this.categorias().map((c) => [c.id, c.nombre]));
  });

  editar(producto: ProductoDto) {
    this.selectedProducto.set({ ...producto });
  }

  protected readonly displayedColumns = computed(() => {
    const columns = ['id', 'nombre', 'descripcion', 'precio', 'cantidadEnStock', 'categoria'];

    if (this.isSuperAdmin()) {
      columns.push('actions');
    }

    return columns;
  });

  dataSource = new MatTableDataSource<ProductoDto>([]);

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService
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
    this.categoriaService.listar().subscribe({
      next: (categorias) => this.categorias.set(categorias),
    });
  }

  eliminar(producto: ProductoDto) {
    this.productoService
      .eliminar(producto.id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (respuesta) => {
          this._snackBar.open(respuesta, 'Cerrar');
          this.cargarProductos();
        },
        error: (error: HttpErrorResponse) => {
          console.log(error);
          this.errorHandler.handle(error);
        },
      });
  }
}
