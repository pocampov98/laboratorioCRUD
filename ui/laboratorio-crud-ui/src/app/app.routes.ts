import { Routes } from '@angular/router';
import { Login } from './login/login';
import { roleGuard } from './role.guard';
import { loggedInGuard } from './logged-in.guard';
import { RegistrarUsuario } from './registrar-usuario/registrar-usuario';
import { MantenimientoProductos } from './mantenimiento-productos/mantenimiento-productos';
import { MantenimientoCategorias } from './mantenimiento-categorias/mantenimiento-categorias';
import { ListaUsuarios } from './lista-usuarios/lista-usuarios';
import { AccesoDenegado } from './acceso-denegado/acceso-denegado';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
    title: 'Inicia sesion',
  },
  {
    path: 'registrar-usuario',
    component: RegistrarUsuario,
    title: 'Registro usuario',
  },
  {
    path: 'productos',
    component: MantenimientoProductos,
    title: 'Productos',
    canActivate: [roleGuard(['USER', 'SUPER_ADMIN'])],
  },
  {
    path: 'categorias',
    component: MantenimientoCategorias,
    title: 'Categorias',
    canActivate: [roleGuard(['USER', 'SUPER_ADMIN'])],
  },
  {
    path: 'usuarios',
    component: ListaUsuarios,
    title: 'Usuarios',
    canActivate: [roleGuard(['SUPER_ADMIN'])],
  },
  {
    path: 'acceso-denegado',
    component: AccesoDenegado,
    title: 'acceso-denegado',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
