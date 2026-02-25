import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FondoService {
  private fondoAlternativo = new BehaviorSubject<boolean>(false);
  private FondoProductos = new BehaviorSubject<boolean>(false);
  fondoAlternativo$ = this.fondoAlternativo.asObservable();
  FondoProductos$ = this.FondoProductos.asObservable();

  activarFondoAlternativo() {
    this.fondoAlternativo.next(true);
  }

  activarFondoNormal() {
    this.fondoAlternativo.next(false);
  }

  activarFondoProductos() {
    this.FondoProductos.next(true);
  }

  activarFondoNormalProductos() {
    this.FondoProductos.next(false);
  }


}

