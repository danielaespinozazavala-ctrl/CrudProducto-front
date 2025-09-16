import { Component, OnInit } from '@angular/core';
import { ProductoService } from '../services/producto.service';
import { Producto } from '../models/producto';

@Component({
  selector: 'app-producto',
  templateUrl: './producto.component.html',
  styleUrls: ['./producto.component.scss']
})
export class ProductoComponent implements OnInit {
  productos: Producto[] = [];
  nombre: string = '';
  precio!: number;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoService.getProductos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => console.error('Error cargando productos', err)
    });
  }

  agregarProducto() {
    if (!this.nombre || this.precio == null) return;

    const nuevoProducto: Producto = {
      nombre: this.nombre,
      precio: this.precio
    };

    this.productoService.addProducto(nuevoProducto).subscribe({
      next: () => {
        this.nombre = '';
        this.precio = 0;
        this.cargarProductos();
      },
      error: (err) => console.error('Error agregando producto', err)
    });
  }

  eliminarProducto(id: number | undefined) {
    if (id == null) return;

    this.productoService.deleteProducto(id).subscribe({
      next: () => this.cargarProductos(),
      error: (err) => console.error('Error eliminando producto', err)
    });
  }
}
