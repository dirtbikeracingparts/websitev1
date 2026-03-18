import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductosModel } from '../../share/models/productosModel';
import { ImagenesModel } from '../../share/models/ImagenesModel';
import { ProductoService } from '../../share/api/producto.service';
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
    private productosService: ProductoService,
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

  listarProductos(subcategoria: string) {
  this.productosService.getProductosPorSubCategoria(subcategoria).subscribe(
    (respuesta: ProductosModel[]) => {
      console.log('Respuesta del backend:', respuesta);
      this.datos.set(respuesta);
    },
    (error) => {
      console.error('Error al listar productos:', error);
    }
  );
}


  detalle(id_producto: number, color?: string) {
    console.log('detalle params:', { id_producto, color });
    if (color) {
      this.router.navigate(['/productos/subcategoria/', id_producto], {
        queryParams: { color: color }, // 👈 se envía como query param
      });
    } else {
      this.router.navigate(['/productos/subcategoria/', id_producto], {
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
    const primerColor = item.imagenes[0].color.nombre;

    // Filtrar solo imágenes de ese color
    return item.imagenes.filter((img) => img.color.nombre === primerColor);
  }

  // Obtener lista de colores únicos desde el array
  getColoresUnicos(item: ProductosModel): string[] {
    if (!item?.imagenes?.length) return [];
    const colores = item.imagenes.map((img) => img.color.nombre);
    return [...new Set(colores)]; // elimina duplicados
  }

  // Obtener la primera imagen de un color
  getPrimeraImagenPorColor(item: ProductosModel, color: string): string | null {
    const imgs = item.imagenes.filter((img) => img.color.nombre === color);
    return imgs.length > 0 ? 'https://slategray-eagle-455156.hostingersite.com/' + imgs[0].url : null;
  }

  // Obtener todas las imágenes de un color
  getPrimeraImagenPorColorBottom(item: ProductosModel, color: string): ImagenesModel[] {
    return item.imagenes.filter((img) => img.color.nombre === color);
  }

  // Cambiar carrusel al color seleccionado
  mostrarImagenesPorColor(item: ProductosModel, color: string) {
    this.colorCarrousel = color;
    const imagenes = this.getPrimeraImagenPorColorBottom(item, color);

    const carouselInner = document.querySelector(`#carousel-${item.id_producto} .carousel-inner`);

    if (carouselInner) {
      // Limpia el contenido actual
      carouselInner.innerHTML = '';

      imagenes.forEach((img, index) => {
        const div = document.createElement('div');
        div.classList.add('carousel-item');
        if (index === 0) div.classList.add('active');

        const imageElement = document.createElement('img');
        imageElement.src = 'https://slategray-eagle-455156.hostingersite.com/' + img.url;
        imageElement.classList.add('d-block', 'w-100');
        imageElement.alt = `${item.nombre} - ${color}`;

        // 🔥 Evento click manual para abrir detalle
        imageElement.addEventListener('click', () => {
          this.detalle(item.id_producto, item.categoria);
        });

        div.appendChild(imageElement);
        carouselInner.appendChild(div);
      });
    }
  }
}
