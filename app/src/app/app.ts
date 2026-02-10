import { Component, signal } from '@angular/core';
import { FondoService } from './share/api/fondo.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'app';
  fondoAlternativo: any;

  constructor(private fondoService: FondoService) {
    this.fondoAlternativo = this.fondoService.fondoAlternativo$;
  }
}

