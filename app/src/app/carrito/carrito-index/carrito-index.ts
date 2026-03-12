import { Component } from '@angular/core';
import { ProductoCarritoModel } from '../../share/models/productoCarritoModel';
import { CarritoService } from '../../share/app/carrito.service';
import { NotificationService } from '../../share/app/notification.service';
import { PedidoModel } from '../../share/models/PedidoModel';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { PoliticaIndex } from '../../share/politica-index/politica-index';
import { TerminosIndex } from '../../share/terminos-index/terminos-index';

@Component({
  selector: 'app-carrito-index',
  standalone: false,
  templateUrl: './carrito-index.html',
  styleUrl: './carrito-index.css',
})
export class CarritoIndex {
  carrito: ProductoCarritoModel[] = [];
  pedidoForm!: FormGroup;

  constructor(
    private carritoService: CarritoService,
    private noti: NotificationService,
    private fb: FormBuilder,
    private dialog: MatDialog,
  ) {}

  ngOnInit() {
    this.carrito = JSON.parse(localStorage.getItem('carrito') || '[]');
    // 🔥 Definir el formulario reactivo con validaciones
    this.pedidoForm = this.fb.group({
      email: ['', [Validators.required]],
      cedula: ['', Validators.required],
      nombre: ['', Validators.required],
      apellidos: ['', Validators.required],
      provincia: ['', Validators.required],
      canton: ['', Validators.required],
      distrito: ['', Validators.required],
      codigoPostal: ['', Validators.required],
      senas: ['', Validators.required],
      telefono: ['', Validators.required],
      aceptaTerminos: new FormControl(false, Validators.requiredTrue),
    });

    console.log(this.carrito);
  }

  obtenerCarrito(): ProductoCarritoModel[] {
    return this.carrito;
  }
  calcularSubtotal(): number {
    const carrito = this.obtenerCarrito();
    return carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
  }

  actualizarCantidad(index: number, nuevaCantidad: number) {
    // Actualizar directamente el array en memoria
    this.carrito[index].cantidad = nuevaCantidad;
    console.log("Aja" + JSON.stringify(this.carrito));
    this.carritoService.actualizarCarrito(this.carrito);
    localStorage.setItem('carrito', JSON.stringify(this.carrito)); // Recalcular subtotal si lo necesitas
    this.calcularSubtotal();
  }

  eliminarProducto(index: number) {
    // Eliminar del array en memoria
    this.carrito.splice(index, 1);

    // Guardar nuevamente en localStorage
    localStorage.setItem('carrito', JSON.stringify(this.carrito));

    // Recalcular subtotal si lo necesitas
    this.calcularSubtotal();
    this.carritoService.actualizarCarrito(this.carrito);
    console.log('Producto eliminado. Carrito actualizado:', this.carrito);
    this.noti.success(null, `Producto eliminado. Carrito actualizado:'`, 1200);
  }

  abrirWhatsApp() {
    console.log;
    if (this.pedidoForm.invalid) {
      // 🔥 marca todos los controles como tocados
      this.pedidoForm.markAllAsTouched();
      this.noti.error(null, 'Por favor complete todos los campos obligatorios.', 3000);
      return;
    }
    const datos = this.pedidoForm.value;
    const productos = this.carrito
  .map((p) =>
    p.categoria === 'Exhaust'
      ? `${p.nombre} (Cantidad: ${p.cantidad})`
      : `${p.nombre} (Talla: ${p.talla}, Color: ${p.color}, Cantidad: ${p.cantidad})`
  )
  .join('\n');

    const mensaje = `Solicitud de Pedido 

Nombre: ${datos.nombre} ${datos.apellidos} 
Cédula: ${datos.cedula} 
Email: ${datos.email} 
Dirección(Provincia, Canton, Distrito): ${datos.provincia}, ${datos.canton}, ${datos.distrito} 
Código Postal: ${datos.codigoPostal} 
Señas: ${datos.senas} 
Teléfono: ${datos.telefono}

Productos: 
${productos} 

Total a pagar: ₡${this.calcularSubtotal()}`;
    const url = `https://wa.me/50672287626?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');

    
    window.location.href = '/';
  }

abrirPrivacidad() {
  this.dialog.open(PoliticaIndex, {
    width: '800px',
    position: { top: '120px'}, // posición en la pantalla
    panelClass: 'modal-privacidad',           // clase CSS personalizada
    disableClose: false,                      // permite cerrar con clic fuera
    autoFocus: true                           // enfoca el contenido al abrir
  });
}

abrirCondiciones() {
  this.dialog.open(TerminosIndex, {
    width: '800px',
    position: { top: '120px'}, // posición en la pantalla
    panelClass: 'modal-privacidad',           // clase CSS personalizada
    disableClose: false,                      // permite cerrar con clic fuera
    autoFocus: true                           // enfoca el contenido al abrir
  });
}



}
