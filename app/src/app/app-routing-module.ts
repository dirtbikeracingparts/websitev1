import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Inicio } from './home/inicio/inicio';
import { PageNotFound } from './share/page-not-found/page-not-found';
import { AcercaDe } from './home/acerca-de/acerca-de';

const routes: Routes = [ 
{ path: 'inicio', component: Inicio }, 
{ path: 'acercade', component: AcercaDe },
{ path: '', redirectTo: '/inicio', pathMatch: 'full' }, 
{ path: '**', component: PageNotFound } 
]; 

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
