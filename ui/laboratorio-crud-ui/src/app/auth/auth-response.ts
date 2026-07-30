import { UsuarioDto } from './usuario-dto';

export interface AuthResponse {
  token: string;
  authUser: UsuarioDto;
  expiresIn: number;
}
