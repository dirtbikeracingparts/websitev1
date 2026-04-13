import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductosIndex } from './productos-index/productos-index';
import { ProductoDetalle } from './producto-detalle/producto-detalle';

const routes: Routes = [ 
  { path: 'productos/:categoria', component: ProductosIndex },
  { path: 'productos/:categoria/subcategoria/:subcategoria', component: ProductosIndex },  
  { path: 'productos/categoria/:id', component: ProductoDetalle},
]; 

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductosRoutingModule { }
