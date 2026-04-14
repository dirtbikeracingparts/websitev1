import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { FondoService } from '../../share/api/fondo.service';
import { CarritoService } from '../../share/app/carrito.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  cantidadCarrito = 0;
  

  constructor(
    private router: Router,
    private fondoService: FondoService,
    private carritoService: CarritoService,
  ) {}

  ngOnInit() {
    this.carritoService.carrito$.subscribe((carrito) => {
      this.cantidadCarrito = carrito.reduce((acc, p) => acc + Number(p.cantidad), 0);
    });
  }

  irAProductos(categoria: string) {
    if(categoria === 'Fox' || categoria === 'ALPINESTARS'){
    }else{
      this.router.navigate(['/productos', categoria]);
    }
    
  }

  irAProductosSubcategoria(categoria: string, subcategoria?: string) {
   // this.router.navigate(['/productos', categoria, 'subcategoria', subcategoria]);
  }

  irAUsuario() {
    //this.router.navigate(['/usuario']);
  }

  irAInicio() {
    this.router.navigate(['/inicio']);
  }

  irAcercaDe() {
    this.router.navigate(['/acercade']);
  }

  irACarrito() {
    //this.router.navigate(['/carrito']);
  }

  isSidenavOpen = false;
  toggleSidenav() {
    this.isSidenavOpen = !this.isSidenavOpen;
  }
  closeSidenav() {
    this.isSidenavOpen = false;
  }

}
