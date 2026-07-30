import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../constants';
import { inject, Injectable } from '@angular/core';
import { ProductoDto } from './producto';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private http = inject(HttpClient);

  private baseUrl = `${API_BASE_URL}/api/producto`;

  guardar(producto: ProductoDto): Observable<ProductoDto> {
    return this.http.post<ProductoDto>(`${this.baseUrl}/guardar`, producto);
  }

  listar(): Observable<ProductoDto[]> {
    return this.http.get<ProductoDto[]>(`${this.baseUrl}/listar`);
  }

  obtenerProducto(id: string): Observable<ProductoDto> {
    return this.http.get<ProductoDto>(`${this.baseUrl}/buscar?id=${id}`);
  }

  modificar(producto: ProductoDto): Observable<ProductoDto> {
    return this.http.put<ProductoDto>(`${this.baseUrl}/modificar`, producto);
  }

  eliminar(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/eliminar?id=${id}`, {
      responseType: 'text',
    });
  }
}
