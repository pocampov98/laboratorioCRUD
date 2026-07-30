export interface UsuarioDto {
  id: number;
  name: string;
  lastname: string;
  email: string;
  password: string;
  createdAt: string;
  updatedAt: string;
  role: string;
  enabled: boolean;
  authorities: string;
  username: string;
  credentialsNonExpired: boolean;
  accountNonExpired: boolean;
  accountNonLocked: boolean;
}
