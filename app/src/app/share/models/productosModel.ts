import { CertificacionesModel } from "./certificacionesModel";
import { EspecificacionesModel } from "./especificacionesModel";
import { ImagenesModel } from "./ImagenesModel";
import { MaterialesCareModel } from "./MaterialesCareModel";

export interface ProductosModel {
    id: number;
    nombre  : string  
    tituloDescripcion: string;
    descripcion : string;
    especificaciones: EspecificacionesModel[];
    certificaciones: CertificacionesModel[];
    MaterialesCare: MaterialesCareModel;
    precio : number;
    imagenes : ImagenesModel[];
    categoria: string;
  }