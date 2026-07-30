import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../auth/auth';
import { RegistroRequest } from './registro-request';
import { Router, RouterLink } from '@angular/router';
import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form, required, submit, FormField, email, pattern } from '@angular/forms/signals';
import { HttpErrorResponse } from '@angular/common/http';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlerService } from '../error-handler';

@Component({
  selector: 'app-registrar-usuario',
  imports: [
    RouterLink,
    FormField,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule,
  ],
  templateUrl: './registrar-usuario.html',
  styleUrls: ['./registrar-usuario.css', '../app.css'],
})
export class RegistrarUsuario {
  private authService = inject(AuthService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private _snackBar = inject(MatSnackBar);
  private errorHandler = inject(ErrorHandlerService);

  registroRequest = signal<RegistroRequest>({
    name: '',
    lastname: '',
    email: '',
    password: '',
  });

  registroForm = form(this.registroRequest, (fieldPath) => {
    required(fieldPath.name, {
      message: 'Este campo es requerido.',
    });

    pattern(fieldPath.name, /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, {
      message: 'El nombre solo puede contener letras.',
    });

    required(fieldPath.lastname, {
      message: 'Este campo es requerido.',
    });

    pattern(fieldPath.lastname, /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, {
      message: 'El apellido solo puede contener letras.',
    });

    required(fieldPath.email, {
      message: 'Este campo es requerido.',
    });

    email(fieldPath.email, {
      message: 'Ingrese un correo electrónico válido.',
    });

    required(fieldPath.password, {
      message: 'Este campo es requerido.',
    });
  });

  onSubmit(event: Event): void {
    event.preventDefault();

    const isValid = this.registroForm().valid();
    if (!isValid) {
      return;
    }

    submit(this.registroForm, async () => {
      const data: RegistroRequest = { ...this.registroRequest() };

      this.authService
        .registrar(data)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (respuesta) => {
            this._snackBar.open('Usuario registrado!', 'Cerrar');
            this.router.navigateByUrl('/login');
          },
          error: (error: HttpErrorResponse) => {
            this.errorHandler.handle(error);
          },
        });
    });
  }
}
