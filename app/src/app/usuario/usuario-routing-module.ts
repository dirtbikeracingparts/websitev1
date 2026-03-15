import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsuarioIndex } from './usuario-index/usuario-index';

const routes: Routes = [
    { path: 'usuario', component: UsuarioIndex},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class UsuarioRoutingModule { }
