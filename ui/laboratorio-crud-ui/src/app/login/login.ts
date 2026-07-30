import { Component, DestroyRef, inject, signal } from '@angular/core';
import { AuthService } from '../auth/auth';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { LoginRequest } from '../login/login-request';
import { form, required, submit, FormField } from '@angular/forms/signals';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorHandlerService } from '../error-handler';

@Component({
  selector: 'app-login',
  imports: [FormField, RouterLink, MatInputModule, MatFormFieldModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css', '../app.css'],
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);
  private _snackBar = inject(MatSnackBar);
  private errorHandler = inject(ErrorHandlerService);

  loginRequest = signal<LoginRequest>({
    email: '',
    password: '',
  });

  loginForm = form(this.loginRequest, (fieldPath) => {
    required(fieldPath.email, { message: 'Este campo es requerido.' });
    required(fieldPath.password, { message: 'Este campo es requerido.' });
  });

  onSubmit(event: Event): void {
    event.preventDefault();

    const isValid = this.loginForm().valid();
    if (!isValid) {
      return;
    }

    submit(this.loginForm, async () => {
      const data: LoginRequest = { ...this.loginRequest() };

      this.authService
        .iniciarSesion(data)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (respuesta) => {
            console.log(respuesta);
            this.authService.guardarSesion(respuesta.token);
            this.authService.guardarUsuario(respuesta.authUser);
            this._snackBar.open('Bienvenido!', 'Cerrar');
            this.router.navigateByUrl('/productos');
          },
          error: (error: HttpErrorResponse) => {
            this.errorHandler.handle(error);
          },
        });
    });
  }
}
