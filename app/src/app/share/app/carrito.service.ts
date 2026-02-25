import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ProductoCarritoModel } from '../models/productoCarritoModel';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private carritoSubject = new BehaviorSubject<ProductoCarritoModel[]>(this.obtenerCarrito());
  carrito$ = this.carritoSubject.asObservable();

  private obtenerCarrito(): ProductoCarritoModel[] {
    return JSON.parse(localStorage.getItem('carrito') || '[]');
  }

  getCantidadTotal(): number {
    return this.obtenerCarrito().reduce((acc, p) => acc + p.cantidad, 0);
  }

  actualizarCarrito(carrito: ProductoCarritoModel[]) {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    this.carritoSubject.next(carrito);
  }
}
