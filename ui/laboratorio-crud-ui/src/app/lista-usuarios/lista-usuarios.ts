import { Component, inject } from '@angular/core';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DestroyRef } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UsuarioDto } from '../auth/usuario-dto';
import { AuthService } from '../auth/auth';
import { ErrorHandlerService } from '../error-handler';

@Component({
  selector: 'app-lista-usuarios',
  imports: [MatTableModule],
  templateUrl: './lista-usuarios.html',
  styleUrls: ['./lista-usuarios.css', '../app.css'],
})
export class ListaUsuarios {
  private authService = inject(AuthService);
  private destroyRef = inject(DestroyRef);
  private _snackBar = inject(MatSnackBar);
  private errorHandler = inject(ErrorHandlerService);

  displayedColumns: string[] = ['id', 'name', 'lastname', 'email', 'role'];

  dataSource = new MatTableDataSource<UsuarioDto>([]);

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.authService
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
}
