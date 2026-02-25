import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Inicio } from './home/inicio/inicio';
import { PageNotFound } from './share/page-not-found/page-not-found';
import { AcercaDe } from './home/acerca-de/acerca-de';
import { Servicios } from './home/servicios/servicios';
import { Contacto } from './home/contacto/contacto';
import { PoliticaIndex } from './share/politica-index/politica-index';
import { TerminosIndex } from './share/terminos-index/terminos-index';

const routes: Routes = [ 
{ path: 'inicio', component: Inicio }, 
{ path: 'acercade', component: AcercaDe },
{ path: 'servicios', component: Servicios },
{ path: 'contacto', component: Contacto },
{ path: '', redirectTo: '/inicio', pathMatch: 'full' }, 
{ path: '**', component: PageNotFound } 
]; 

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
