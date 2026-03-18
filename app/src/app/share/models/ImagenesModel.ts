import { ColorModel } from "./colorModel";

export interface ImagenesModel {
  id: number;
  id_imagen: number;
  url: string;
  altText?: String;
  id_producto: string;
  precio: number;
  id_color: number;
  color: ColorModel
}
