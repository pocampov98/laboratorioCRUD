import { Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class ErrorHandlerService {
  private snackBar = inject(MatSnackBar);

  handle(error: HttpErrorResponse): void {
    console.error(error);

    let mensaje = 'Ha ocurrido un error.';

    if (typeof error.error === 'string') {
      mensaje = error.error;
    } else if (error.error?.mensaje) {
      mensaje = error.error.mensaje;
    } else if (error.error?.message) {
      mensaje = error.error.message;
    }

    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 5000,
    });
  }
}
