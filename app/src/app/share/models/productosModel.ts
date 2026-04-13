import { CertificacionesModel } from "./certificacionesModel";
import { EspecificacionesModel } from "./especificacionesModel";
import { ImagenesModel } from "./ImagenesModel";
import { MaterialesCareModel } from "./MaterialesCareModel";
import { SubcategoriaModel } from "./subcategoriaModel";

export interface ProductosModel {
    id: number;
    id_producto: number;
    nombre  : string  ;
    tituloDescripcion: string;
    descripcion : string;
    precio : number;
    stock: number;
    id_subcategoria: number;
    subcategoria: SubcategoriaModel
    especificaciones: EspecificacionesModel[];
    certificaciones: CertificacionesModel[];
    id_care: number;
    materialesCare: MaterialesCareModel;
    
    imagenes : ImagenesModel[];
    categoria: string;
    subcategoriaparam : string;

    cotizar: boolean;
  }