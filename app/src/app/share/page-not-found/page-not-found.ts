import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FondoService } from '../api/fondo.service';

@Component({
  selector: 'app-page-not-found',
  standalone: false,
  templateUrl: './page-not-found.html',
  styleUrl: './page-not-found.css',
})
export class PageNotFound {
  constructor(private router: Router,private fondoService: FondoService) { } 
  irInicio() { 
    // Redireccionar a la ruta raíz  
    this.router.navigate(['/']); 
    this.fondoService.activarFondoNormal();
    this.fondoService.activarFondoNormalProductos();
  } 
}
