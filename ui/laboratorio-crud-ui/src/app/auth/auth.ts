import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../constants';
import { RegistroRequest } from '../registrar-usuario/registro-request';
import { AuthResponse } from './auth-response';
import { UsuarioDto } from './usuario-dto';
import { LoginRequest } from '../login/login-request';

export interface UsuarioSesion {
  id: number;
  role: string;
}

/**
 * Servicio encargado de la autenticacion de usuarios
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private static readonly TOKEN_KEY = 'token';
  private static readonly USUARIO_KEY = 'authUser';

  private baseUrl = `${API_BASE_URL}/auth`;
  private http = inject(HttpClient);

  private roles = signal<string[]>([]);

  /**
   * Usuario en sesion como signal privado — solo contiene id y role.
   */
  private usuarioEnSesion = signal<UsuarioSesion | null>(null);

  /** Usuario en sesion (solo lectura); null si no hay sesion iniciada. */
  readonly authUser = this.usuarioEnSesion.asReadonly();

  setRoles(roles: string[]): void {
    this.roles.set(roles);
  }

  hasRole(role: string): boolean {
    return this.roles().includes(role);
  }

  hasAnyRole(rolesToCheck: string[]): boolean {
    return rolesToCheck.some((r) => this.roles().includes(r));
  }

  constructor() {
    const usuario = this.obtenerUsuario();
    this.roles.set(usuario?.role ? [usuario.role] : []);
    this.usuarioEnSesion.set(usuario);
  }

  registrar(request: RegistroRequest): Observable<UsuarioDto> {
    return this.http.post<UsuarioDto>(`${this.baseUrl}/signup`, request);
  }

  iniciarSesion(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, request);
  }

  guardarSesion(token: string): void {
    localStorage.setItem(AuthService.TOKEN_KEY, token);
  }

  obtenerToken(): string | null {
    return localStorage.getItem(AuthService.TOKEN_KEY);
  }

  /**
   * Guarda en el almacenamiento local (y en memoria) solo el id y el rol
   * del usuario en sesion.
   *
   * @param authUser - Usuario completo devuelto por el backend al
   *                   registrarse o iniciar sesion.
   */
  guardarUsuario(authUser: UsuarioDto): void {
    const usuarioSesion: UsuarioSesion = {
      id: authUser.id,
      role: (authUser.role as any)?.name ?? authUser.role,
    };
    localStorage.setItem(AuthService.USUARIO_KEY, JSON.stringify(usuarioSesion));
    this.roles.set([usuarioSesion.role]);
    this.usuarioEnSesion.set(usuarioSesion);
  }

  /**
   * Obtiene los datos del usuario en sesion desde el almacenamiento local.
   *
   * @returns El usuario almacenado (id y role), o null si no hay sesion iniciada.
   */
  obtenerUsuario(): UsuarioSesion | null {
    const json = localStorage.getItem(AuthService.USUARIO_KEY);
    if (!json || json === 'undefined') {
      return null;
    }
    try {
      return JSON.parse(json) as UsuarioSesion;
    } catch {
      localStorage.removeItem(AuthService.USUARIO_KEY);
      return null;
    }
  }

  cerrarSesion(): void {
    localStorage.removeItem(AuthService.TOKEN_KEY);
    localStorage.removeItem(AuthService.USUARIO_KEY);

    this.roles.set([]);
    this.usuarioEnSesion.set(null);
  }

  listar(): Observable<UsuarioDto[]> {
    return this.http.get<UsuarioDto[]>(`${this.baseUrl}/listar`);
  }
}
