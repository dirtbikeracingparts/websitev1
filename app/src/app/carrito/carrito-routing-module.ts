import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CarritoIndex } from './carrito-index/carrito-index';

const routes: Routes = [
  { path: 'carrito', component: CarritoIndex }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CarritoRoutingModule { }
