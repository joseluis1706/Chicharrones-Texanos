import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

import { CommonModule } from '@angular/common';
import { CarritoService } from './core/services/carrito.service';
import { NavbarComponent } from "./shared/navbar/navbar.component";
import { FooterComponent } from "./features/footer/footer.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {

  cantidad$: any;

  constructor(private carritoService: CarritoService) {
    this.cantidad$ = this.carritoService.cantidad$;
  }

  obtenerItems() {
    return this.carritoService.obtenerItems();
  }
}
