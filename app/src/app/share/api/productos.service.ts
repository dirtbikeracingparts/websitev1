import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductosModel } from '../models/productosModel';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  private jsonUrl = 'assets/cascos.json';

  constructor(private http: HttpClient) {}

  // Obtener todos los productos
  get(categoria: string): Observable<ProductosModel[]> {
    return this.http.get<ProductosModel[]>(this.jsonUrl).pipe(
      map((data) => {
        if (categoria) {
          // Filtra por el campo "categoria" dentro de cada producto
          return data.filter(
            (producto) => producto.categoria.toLowerCase() === categoria.toLowerCase(),
          );
        }
        // Si no se pasa categoría, devuelve todos los productos
        return data;
      }),
    );
  }

  // Obtener producto por id
  getById(id: number, categoria: string): Observable<ProductosModel | undefined> {
    return this.get(categoria).pipe(
      map((productos: ProductosModel[]) => productos.find((p) => p.id === id)),
    );
  }
}
