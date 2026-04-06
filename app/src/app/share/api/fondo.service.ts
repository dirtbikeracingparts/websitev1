import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FondoService {
  private fondoHeaderProductos = new BehaviorSubject<boolean>(false);
  private FondoProductos = new BehaviorSubject<boolean>(false);
  FondoProductos$ = this.FondoProductos.asObservable();
  fondoHeaderProductos$ = this.fondoHeaderProductos.asObservable();


  activarFondoHeader() {
    this.fondoHeaderProductos.next(true);
  }

  activarFondoNormalHeader() {
    this.fondoHeaderProductos.next(false);
  }

  activarFondoProductos() {
    this.FondoProductos.next(true);
  }

  activarFondoNormalProductos() {
    this.FondoProductos.next(false);
  }


}

