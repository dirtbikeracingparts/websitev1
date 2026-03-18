import { Component, OnInit, signal } from '@angular/core';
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
  fondoAlternativo: any;
  fondoProductos: any;

  constructor(
    private router: Router,
    private fondoService: FondoService,
  ) {
    this.fondoAlternativo = this.fondoService.fondoAlternativo$;
    this.fondoProductos = this.fondoService.FondoProductos$;
  }
  
  ngOnInit() {
    // Escucha cambios de ruta
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        if (event.url.includes('productos')|| event.url.includes('carrito')) {
          // Activa el fondo alternativo de productos
          this.fondoService.activarFondoAlternativo();
          this.fondoService.activarFondoProductos();
        } else {
          this.fondoService.activarFondoNormal();
          this.fondoService.activarFondoNormalProductos();
        }
      });
  }
}
