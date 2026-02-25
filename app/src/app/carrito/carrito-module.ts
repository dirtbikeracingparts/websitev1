import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CarritoRoutingModule } from './carrito-routing-module';
import { CarritoIndex } from './carrito-index/carrito-index';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    CarritoIndex
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CarritoRoutingModule
  ]
})
export class CarritoModule { }
