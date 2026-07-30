import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { NavbarItem } from './navbar-item';
import { AuthService } from '../auth/auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, MatToolbarModule, MatButtonModule, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly authService = inject(AuthService);
  protected readonly authUser = this.authService.authUser;
  private readonly router = inject(Router);

  protected readonly ALL_MENU_ITEMS: NavbarItem[] = [
    {
      label: 'Productos',
      route: '/productos',
      roles: ['USER', 'SUPER_ADMIN'],
    },
    {
      label: 'Categorias',
      route: '/categorias',
      roles: ['USER', 'SUPER_ADMIN'],
    },
    {
      label: 'Usuarios',
      route: '/usuarios',
      roles: ['SUPER_ADMIN'],
    },
  ];

  /**
   * Opciones visibles según el rol del usuario.
   */
  protected readonly menuItems = computed(() =>
    this.ALL_MENU_ITEMS.filter((item) => this.authService.hasAnyRole(item.roles)),
  );

  /**
   * Cierra la sesión y regresa al registro.
   */
  protected cerrarSesion(): void {
    this.authService.cerrarSesion();

    void this.router.navigateByUrl('/login');
  }
}
