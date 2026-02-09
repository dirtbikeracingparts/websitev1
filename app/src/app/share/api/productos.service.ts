import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseAPI } from './base-api';
import { ProductosModel } from '../models/productosModel';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductosService { private jsonUrl = 'assets/cascos.json';
constructor(private http: HttpClient) {} 
get(): Observable<ProductosModel[]> { return this.http.get<ProductosModel[]>(this.jsonUrl); } }