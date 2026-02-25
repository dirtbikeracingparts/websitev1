import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductosModel } from '../../share/models/productosModel';
import { ProductosService } from '../../share/api/productos.service';
import { ImagenesModel } from '../../share/models/ImagenesModel';
import { Carousel } from 'bootstrap';
@Component({
  selector: 'app-productos-index',
  standalone: false,
  templateUrl: './productos-index.html',
  styleUrl: './productos-index.css',
})
export class ProductosIndex {
  datos = signal<ProductosModel[]>([]);
  categoria: string = '';
  colorCarrousel: string = '';
  constructor(
    private productosService: ProductosService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const categoria = params.get('categoria') ?? '';
      this.categoria = categoria;
      console.log('Categoría recibida Productos:', categoria); // 👈 Verificación en consola
      this.listarProductos(categoria);
    });
  }

  listarProductos(categoria: string) {
    this.productosService.get(categoria).subscribe((respuesta: ProductosModel[]) => {
      console.log('Respuesta del JSON local:', respuesta);
      this.datos.set(respuesta);
    });
  }

  detalle(id: number, categoria: string, color?: string) {
    if (color) {
      this.router.navigate(['/productos/', categoria, id], {
        queryParams: { color: color }, // 👈 se envía como query param
      });
    } else {
      this.router.navigate(['/productos/', categoria, id], {
        queryParams: { color: this.colorCarrousel },
      });
    }
  }

  agregarAlCarrito(producto: ProductosModel) {
    console.log('🛒 Producto agregado al carrito:', producto);
    // Aquí puedes implementar la lógica de carrito (guardar en signal, localStorage, etc.)
  }

  getImagenesPorColor(item: ProductosModel): ImagenesModel[] {
    if (!item?.imagenes?.length) return [];

    // Detectar el primer color del array
    const primerColor = item.imagenes[0].color;

    // Filtrar solo imágenes de ese color
    return item.imagenes.filter((img) => img.color === primerColor);
  }

  // Obtener lista de colores únicos desde el array
  getColoresUnicos(item: ProductosModel): string[] {
    if (!item?.imagenes?.length) return [];
    const colores = item.imagenes.map((img) => img.color);
    return [...new Set(colores)]; // elimina duplicados
  }

  // Obtener la primera imagen de un color
  getPrimeraImagenPorColor(item: ProductosModel, color: string): string | null {
    const imgs = item.imagenes.filter((img) => img.color === color);
    return imgs.length > 0 ? imgs[0].url : null;
  }

  // Obtener todas las imágenes de un color
  getPrimeraImagenPorColorBottom(item: ProductosModel, color: string): ImagenesModel[] {
    return item.imagenes.filter((img) => img.color === color);
  }

  // Cambiar carrusel al color seleccionado
  mostrarImagenesPorColor(item: ProductosModel, color: string) {
    this.colorCarrousel = color;
    const imagenes = this.getPrimeraImagenPorColorBottom(item, color);

    const carouselInner = document.querySelector(`#carousel-${item.id} .carousel-inner`);

    if (carouselInner) {
      // Limpia el contenido actual
      carouselInner.innerHTML = '';

      imagenes.forEach((img, index) => {
        const div = document.createElement('div');
        div.classList.add('carousel-item');
        if (index === 0) div.classList.add('active');

        const imageElement = document.createElement('img');
        imageElement.src = img.url;
        imageElement.classList.add('d-block', 'w-100');
        imageElement.alt = `${item.nombre} - ${color}`;

        // 🔥 Evento click manual para abrir detalle
        imageElement.addEventListener('click', () => {
          this.detalle(item.id, item.categoria);
        });

        div.appendChild(imageElement);
        carouselInner.appendChild(div);
      });
    }
  }
}
