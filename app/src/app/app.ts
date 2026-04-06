import { Component, HostListener, OnInit, signal } from '@angular/core';
import { FondoService } from './share/api/fondo.service';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = 'app';
  fondoheaderProductos: any;
  fondoProductos: any;
  lastScrollTop = 0;
  headerClass = '';
  rutaInicio = true;

  constructor(
    private router: Router,
    private fondoService: FondoService,
  ) {
    this.fondoheaderProductos = this.fondoService.fondoHeaderProductos$
    this.fondoProductos = this.fondoService.FondoProductos$
  }
ngOnInit() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        // Detectar si estamos en inicio
        if (event.urlAfterRedirects === '/' || event.urlAfterRedirects.startsWith('/inicio')) {
          this.rutaInicio = true;
          this.headerClass = ''; // transparente al cargar
          this.fondoService.activarFondoNormalHeader();
          this.fondoService.activarFondoNormalProductos();
        } else {
          this.rutaInicio = false;
          this.headerClass = 'scrolled'; // gris permanente
          this.fondoService.activarFondoHeader();
          this.fondoService.activarFondoProductos();
        }
      });
  }
@HostListener('window:scroll', [])
onWindowScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;

  if (this.rutaInicio) {
    // --- Lógica para inicio ---
    if (scrollTop === 0) {
      // Arriba del todo → transparente
      this.headerClass = '';
    } else {
      // Bajando o en cualquier posición > 0 → gris
      this.headerClass = 'scrolled';
    }
  } else {
    // --- Lógica para otras rutas ---
    // Siempre gris, sin importar posición
    this.headerClass = 'scrolled';
  }

  // Detectar dirección del scroll para ocultar/mostrar
  if (scrollTop > this.lastScrollTop) {
    // Bajando → ocultar
    this.headerClass += ' hidden';
  } else if (scrollTop < this.lastScrollTop && scrollTop > 0) {
    // Subiendo → mostrar
    this.headerClass = 'scrolled';
  }

  this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}

}
