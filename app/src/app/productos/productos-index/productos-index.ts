import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProductosModel } from '../../share/models/productosModel';
import { ProductosService } from '../../share/api/productos.service';

@Component({
  selector: 'app-productos-index',
  standalone: false,
  templateUrl: './productos-index.html',
  styleUrl: './productos-index.css',
})
export class ProductosIndex {
  datos = signal<ProductosModel[]>([]);

  constructor(
    private productosService: ProductosService,
    private router: Router,
  ) {
    this.listarProductos();
  }
  listarProductos() {
    this.productosService.get().subscribe((respuesta: ProductosModel[]) => {
      console.log('Respuesta del JSON local:', respuesta);
      this.datos.set(respuesta);
    });
  }
  detalle(id: number) {
    this.router.navigate(['/categorias/', id]);
  }

  agregarAlCarrito(producto: ProductosModel) {
  console.log('🛒 Producto agregado al carrito:', producto);
  // Aquí puedes implementar la lógica de carrito (guardar en signal, localStorage, etc.)
}


}
