import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../core/services/carrito.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})

export class CarritoComponent {

  constructor(public carritoService: CarritoService) { }

  obtenerItems() {
    return this.carritoService.obtenerItems();
  }

  obtenerSubtotal() {
    return this.carritoService.obtenerSubtotal();
  }

  eliminar(item: any) {
    const items = this.carritoService.obtenerItems();
    const index = items.indexOf(item);
    if (index > -1) {
      items.splice(index, 1);
    }
  }

  aumentar(item: any) {
    this.carritoService.agregarProducto(item);
    this.obtenerSubtotal();
  }

  disminuir(item: any) {
    this.carritoService.disminuirCantidad(item);
    this.obtenerSubtotal();
  }
}
