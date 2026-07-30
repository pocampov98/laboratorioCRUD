import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../constants';
import { inject, Injectable } from '@angular/core';
import { CategoriaDto } from './categoria-dto';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  private http = inject(HttpClient);

  private baseUrl = `${API_BASE_URL}/api/categoria`;

  guardar(categoria: CategoriaDto): Observable<CategoriaDto> {
    return this.http.post<CategoriaDto>(`${this.baseUrl}/guardar`, categoria);
  }

  listar(): Observable<CategoriaDto[]> {
    return this.http.get<CategoriaDto[]>(`${this.baseUrl}/listar`);
  }

  obtenerCategoria(id: string): Observable<CategoriaDto> {
    return this.http.get<CategoriaDto>(`${this.baseUrl}/buscar?id=${id}`);
  }

  modificar(categoria: CategoriaDto): Observable<CategoriaDto> {
    return this.http.put<CategoriaDto>(`${this.baseUrl}/modificar`, categoria);
  }

  eliminar(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/eliminar?id=${id}`, {
      responseType: 'text',
    });
  }
}
