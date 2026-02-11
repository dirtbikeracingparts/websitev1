import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FondoService } from '../../share/api/fondo.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(
    private router: Router,
    private fondoService: FondoService,
  ) {}
  irAProductos() {
    this.fondoService.activarFondoAlternativo();
    this.router.navigate(['/productos']);
  }
  irAInicio() {
    this.fondoService.activarFondoNormal();
    this.router.navigate(['/inicio']);
  }

  irAcercaDe() {
    this.fondoService.activarFondoNormal();
    this.router.navigate(['/acercade']);
  }

  isSidenavOpen = false;
  toggleSidenav() {
    this.isSidenavOpen = !this.isSidenavOpen;
  }
  closeSidenav() {
    this.isSidenavOpen = false;
  }
}
