import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductosModel } from '../../share/models/productosModel';
import { ImagenesModel } from '../../share/models/ImagenesModel';
import { ProductoService } from '../../share/api/producto.service';
import { Location } from '@angular/common';
@Component({
  selector: 'app-productos-index',
  standalone: false,
  templateUrl: './productos-index.html',
  styleUrl: './productos-index.css',
})
export class ProductosIndex {
  datos = signal<ProductosModel[]>([]);
  categoria: string = '';
  subcategoria: string = '';
  colorCarrousel: string = '';
 isLoading = true;
 private EXPIRATION_DATE = new Date("2026-04-15T17:00:00"); // 15 abril 2026, 5:00 pm

  constructor(
    private productosService: ProductoService,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const categoria = params.get('categoria') ?? '';
      this.categoria = categoria;
      const subcategoria = params.get('subcategoria') ?? '';
      this.subcategoria = subcategoria;
      console.log('Categoría recibida Productos:', categoria); // 👈 Verificación en consola
      this.listarProductos(categoria, subcategoria);
    });
  }

  listarProductos(categoria: string, subcategoria?: string) {
  console.log('Listar productos con:', { categoria, subcategoria });

  const key = `${categoria}_${subcategoria || ''}`;

  // ✅ Revisar si hay datos en localStorage
  const storedStr = localStorage.getItem(key);
  if (storedStr) {
    const stored = JSON.parse(storedStr);

    // Verificar si aún no ha expirado
    if (Date.now() < this.EXPIRATION_DATE.getTime()) {
      console.log('📦 Usando datos de localStorage (válidos hasta la fecha definida)');
      this.datos.set(stored.data);
      this.isLoading = false;
      return;
    } else {
      console.log('⏰ Datos expirados según fecha definida, se borran');
      localStorage.removeItem(key);
    }
  }

  // 🌐 Si no hay datos válidos → llamar API
  if (subcategoria && subcategoria !== '') {
    this.productosService.getProductosByCategoriaYSubcategoria(categoria, subcategoria).subscribe(
      (respuesta: ProductosModel[]) => {
        console.log('Respuesta del backend:', respuesta);

        // 🔥 Guardar en localStorage
        localStorage.setItem(key, JSON.stringify({
          data: respuesta,
          timestamp: Date.now()
        }));

        this.datos.set(respuesta);
        this.isLoading = false;
      },
      (error) => {
        console.error('Error al listar productos:', error);
        this.isLoading = false;
      }
    );
  } else {
    this.productosService.getProductosPorSubCategoria(categoria).subscribe(
      (respuesta: ProductosModel[]) => {
        console.log('Respuesta del backend:', respuesta);

        // 🔥 Guardar en localStorage
        localStorage.setItem(key, JSON.stringify({
          data: respuesta,
          timestamp: Date.now()
        }));

        this.datos.set(respuesta);
        this.isLoading = false;
      },
      (error) => {
        console.error('Error al listar productos:', error);
        this.isLoading = false;
      }
    );
  }
}


  detalle(id_producto: number, color?: string) {
    console.log('detalle params:', { id_producto, color });
    if (color) {
      this.router.navigate(['/productos/categoria/', id_producto], {
        queryParams: { color: color }, // 👈 se envía como query param
      });
    } else {
      this.router.navigate(['/productos/categoria/', id_producto], {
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
    return imgs.length > 0 ? 'images/' + imgs[0].url : null;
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
        imageElement.src = 'images/' + img.url;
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

    goBack(): void {
    this.location.back(); // 🔙 vuelve a la página anterior en el historial
  }
}
