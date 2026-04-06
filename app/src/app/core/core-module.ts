import { NgModule } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';  
import { Header } from './header/header';
import { Footer } from './footer/footer';
import {MatIconModule} from '@angular/material/icon'; 
import {MatButtonModule} from '@angular/material/button'; 
import {MatToolbarModule} from '@angular/material/toolbar'; 
import {MatMenuModule} from '@angular/material/menu'; 
import {MatBadgeModule} from '@angular/material/badge' 
import { MatSidenavModule } from '@angular/material/sidenav';


@NgModule({
  declarations: [
    Header,
    Footer,
  ],
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatButtonModule,
    MatToolbarModule,
    MatMenuModule,
    MatBadgeModule,
    MatSidenavModule,
  ],
  exports: [
    Header,
    Footer
  ]
})
export class CoreModule { }
