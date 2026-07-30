import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { EMPTY, catchError, throwError } from 'rxjs';
import { API_BASE_URL } from '../constants';
import { AuthService } from './auth';

/**
 * 1. Adjunta el token JWT de la sesion (`Authorization: Bearer`) a las
 *    peticiones dirigidas al backend.
 * 2. Ante un 401 en un endpoint protegido (sesion expirada o invalida), limpia
 *    la sesion, avisa al usuario y lo devuelve a la pantalla de registro, en
 *    lugar de dejar que aparezca un error generico.
 *
 * Los endpoints de autenticacion (`/auth/`) se excluyen del manejo del 401,
 * para que la propia pantalla de registro gestione sus errores
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.obtenerToken();
  if (token && req.url.startsWith(API_BASE_URL)) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  const esEndpointAuth = req.url.includes('/auth/');

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !esEndpointAuth) {
        authService.cerrarSesion();
        if (!router.url.startsWith('/registro')) {
          router.navigateByUrl('/registro');
        }
        return EMPTY;
      }
      return throwError(() => error);
    }),
  );
};
