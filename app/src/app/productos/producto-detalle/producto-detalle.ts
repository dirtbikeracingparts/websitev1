import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductosModel } from '../../share/models/productosModel';
import { ProductoCarritoModel } from '../../share/models/productoCarritoModel';
import { Location } from '@angular/common';
import { NotificationService } from '../../share/app/notification.service';
import { CarritoService } from '../../share/app/carrito.service';
import { ProductoService } from '../../share/api/producto.service';
@Component({
  selector: 'app-producto-detalle',
  standalone: false,
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css',
})
export class ProductoDetalle {
  datos = signal<ProductosModel | null>(null);
  private productoService = inject(ProductoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  colorSeleccionado = signal<string>('');
  tallaSeleccionada: string = '';
  constructor(
    private location: Location,
    private noti: NotificationService,
    private carritoService: CarritoService,
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const categoria = this.route.snapshot.paramMap.get('categoria') ?? '';
    const color = this.route.snapshot.queryParamMap.get('color'); 
    if (!isNaN(id)) {
      this.obtenerProducto(id);
    }
    if (color) { this.colorSeleccionado.set(color); // 👈 asigna el color recibido 
      }
  }

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const colorSeleccionado = params['color'];
      if (colorSeleccionado) {
        this.colorSeleccionado.set(colorSeleccionado);
        console.log('Color recibido:', colorSeleccionado);
      }
    });
  }

  obtenerProducto(id: number): void {
  this.productoService.getById(id).subscribe((data) => {
    if (data) {
      this.datos.set(data);
      //console.log("AJUSTEEEEE", JSON.stringify(this.datos(), null, 2));
      // 🔥 Solo asigna el primer color si no hay uno ya seleccionado
      if (!this.colorSeleccionado() && data.imagenes?.length > 0) {
        const primerColor = data.imagenes[0].color.nombre;
        this.colorSeleccionado.set(primerColor);
      }
    } else {
      console.warn('Producto no encontrado');
    }
  });
}


  goBack(): void {
    this.router.navigate(['/productos']);
  }

  toggleZoom(event: Event) {
    const img = event.target as HTMLElement;
    img.classList.toggle('zoomed');
  }

  onMouseMove(event: MouseEvent) {
    const img = event.target as HTMLImageElement;
    if (img.classList.contains('zoomed')) {
      const rect = img.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      img.style.transformOrigin = `${x}% ${y}%`;
    }
  }

  getColoresUnicos(): string[] {
    const producto = this.datos();
    if (!producto?.imagenes) return [];

    return [...new Set(producto.imagenes.map((img) => img.color.nombre.trim()))];
  }

  getPrimeraImagenPorColor(color: string) {
    const producto = this.datos();
    return producto?.imagenes.find((img) => img.color.nombre === color);
  }

  getImagenesPorColorSeleccionado() {
    const producto = this.datos();
    const color = this.colorSeleccionado();

    if (!producto?.imagenes || !color) return [];

    return producto.imagenes.filter((img) => img.color.nombre === color);
  }

  seleccionarColor(color: string) {
    this.colorSeleccionado.set(color);
  }

  seleccionarTalla(talla: string) {
    this.tallaSeleccionada = talla;
  }

  agregarAlCarrito() {
  if (this.datos() != null) {
    const esExhaust = this.datos()!.categoria === 'Exhaust';

    const producto: ProductoCarritoModel = {
      id: this.datos()!.id,
      nombre: this.datos()!.nombre,
      precio: this.datos()!.precio,
      imagen: esExhaust
        ? this.getPrimeraImagenPorColor(this.colorSeleccionado())?.url || ''
        : this.getPrimeraImagenPorColor(this.colorSeleccionado())?.url || '',
      color: esExhaust ? '' : this.colorSeleccionado(),
      talla: esExhaust ? '' : this.tallaSeleccionada,
      cantidad: 1,
      categoria: this.datos()?.categoria || ''
    };

    const carrito: ProductoCarritoModel[] = JSON.parse(localStorage.getItem('carrito') || '[]');

    // Ajustar la búsqueda: si es exhaust, no se compara color ni talla
    const index = carrito.findIndex((p) =>
      esExhaust
        ? p.id === producto.id
        : p.id === producto.id && p.color === producto.color && p.talla === producto.talla
    );

    if (index > -1) {
      if (carrito[index].cantidad < 5) {
        carrito[index].cantidad += 1;
        this.noti.success(null, `${carrito[index].nombre} cantidad actualizada en carrito`, 5000);
      }
    } else {
      carrito.push(producto);
      this.noti.success(null, `${producto.nombre} se agregó al carrito`, 1000);
    }

    this.carritoService.actualizarCarrito(carrito);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    console.log('Carrito actualizado:', carrito);
  } else {
    console.warn('No se puede agregar al carrito: datos() es null');
  }
}

  limpiarCarrito() {
    localStorage.clear(); // Consultar el carrito
    const carrito = JSON.parse(localStorage.getItem('carrito') || '[]');
    console.log('Carrito después de borrar:', carrito);
  }

  volver() {
    this.location.back();
  }

cotizar(producto: ProductosModel) {
  if (!producto) {
    console.warn("No hay producto seleccionado para cotizar");
    return;
  }

  // Base del mensaje
  let mensaje = `Solicitud de Cotización

Producto: ${producto.nombre}`;

  // Solo agregar color y talla si NO es Exhaust
  if (producto.subcategoria?.nombre !== 'Exhaust') {
    mensaje += `

Color seleccionado: ${this.colorSeleccionado() || 'Ninguno'}
Talla seleccionada: ${this.tallaSeleccionada || 'Ninguna'}`;
  }

  mensaje += `

Por favor enviar detalles de la cotización.`;

  // Número de WhatsApp destino
  const telefono = "50672287626";

  // Construir URL de WhatsApp
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

  // Abrir WhatsApp en nueva pestaña
  window.open(url, "_blank");

  // Notificación visual
  this.noti.success(null, `Solicitud de cotización enviada para ${producto.nombre}`, 3000);
}


}
