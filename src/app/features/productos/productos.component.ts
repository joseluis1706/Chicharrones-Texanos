import { Component, OnInit } from '@angular/core';
import { ProductoService, Producto } from '../../core/services/producto.service';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../core/services/carrito.service'
import { FormsModule } from "@angular/forms";
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrls: ["./productos.component.css"]
})
export class ProductosComponent implements OnInit {

  productos: Producto[] = [];
  loading = true;

  constructor(private productoService: ProductoService, private carritoService: CarritoService) { }

  ngOnInit(): void {
    this.loading = true;
    this.productoService.listar().subscribe(data => {
      this.productos = data.map((p: any) => ({
        ...p,

        cantidad: 1
      }));
      this.loading = false;
    });
  }

  aumentarCantidad(producto: any) {
    producto.cantidad++;
  }

  disminuirCantidad(producto: any) {
    if (producto.cantidad > 1) {
      producto.cantidad--;
    }
  }
  
  agregarAlCarrito(producto: Producto) {
    this.carritoService.agregarProducto(producto);
    producto.cantidad
    Swal.fire({
      toast: true,
      position: 'top',
      icon: 'success',
      title: `${producto.nombre} agregado`,
      html: `<b>Total actual:</b> $${this.carritoService.obtenerSubtotal()}`,
      showConfirmButton: false,
      timer: 3000
    });
    producto.cantidad = 1;
  }
}
