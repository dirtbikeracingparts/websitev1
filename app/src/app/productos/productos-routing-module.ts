import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductosIndex } from './productos-index/productos-index';

const routes: Routes = [ 
  { path: 'productos', component: ProductosIndex }, 
]; 

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductosRoutingModule { }
