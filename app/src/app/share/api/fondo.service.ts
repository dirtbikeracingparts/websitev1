import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FondoService {
  private fondoAlternativo = new BehaviorSubject<boolean>(false);
  fondoAlternativo$ = this.fondoAlternativo.asObservable();

  activarFondoAlternativo() {
    this.fondoAlternativo.next(true);
  }

  activarFondoNormal() {
    this.fondoAlternativo.next(false);
  }
}

