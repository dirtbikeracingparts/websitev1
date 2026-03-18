import { ProductosModel } from './productosModel';

export interface SubcategoriaModel {
  id: number;
  id_subcategoria: number;
  nombre: string;
  id_categoria: number;
  categoria: string; //Categoria model
  productos: ProductosModel[];
}
