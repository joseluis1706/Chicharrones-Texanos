import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CarritoService } from '../../core/services/carrito.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ["./checkout.component.css"]
})
export class CheckoutComponent {

  nombreCliente = '';
  telefono = '';
  direccion = '';
  metodoPago = 'EFECTIVO';

  cargando = false;
  mensaje = '';
  items: any[] = [];
  total: number = 0;
  subtotal: number = 0;
  tipoMensaje: string | undefined;
 

  constructor(
    private carritoService: CarritoService,
    private router: Router
  ) { }

  ngOnInit() {
    this.items = this.carritoService.obtenerItems();
    this.total = this.carritoService.obtenerSubtotal();
    this.subtotal = this.carritoService.obtenerSubtotal();
  }

  // ✅ MÉTODO DE VALIDACIÓN (AQUÍ DENTRO DE LA CLASE)
  formularioValido(): boolean {
    return (      
      this.nombreCliente.trim() !== ''  &&
      this.telefono.trim() !== '' &&
      this.direccion.trim() !== '' &&
      this.carritoService.obtenerItems().length > 0 &&
      !this.cargando
    );
  }

  confirmarPedido() {

    if (!this.formularioValido()) {
      this.mensaje = 'Completa todos los campos';
      return;
    }

    const items = this.carritoService.obtenerItems();
    const total = this.carritoService.obtenerSubtotal();

    const mensaje = this.generarMensajeWhatsApp(items, total);

    const numero = "573013829578";

    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, '_blank');

    // limpiar carrito
    this.carritoService.limpiarCarrito();

    // limpiar formulario
    this.nombreCliente = '';
    this.telefono = '';
    this.direccion = '';
    this.metodoPago = 'EFECTIVO';

    this.items = [];
    this.total = 0;
    this.subtotal = 0;

    // limpiar carrito
    this.carritoService.limpiarCarrito();

    Swal.fire({
      icon: 'success',
      title: '¡Pedido enviado!',
      html: 'Gracias por pedir en <b>Texanos Gastro Bar 🍟</b><br>Te contactaremos pronto.',
      confirmButtonText: 'Volver al inicio',
      confirmButtonColor: '#d4a017'
    }).then(() => {
      this.router.navigate(['/']);
    });

    this.mensaje = "Pedido enviado con éxito 🎉";
  }


  generarMensajeWhatsApp(items: any[], total: number): string {

    let mensaje = `🧾 *NUEVO PEDIDO*\n\n`;

    mensaje += `👤 Cliente: ${this.nombreCliente}\n`;
    mensaje += `📞 Teléfono: ${this.telefono}\n`;
    mensaje += `📍 Dirección: ${this.direccion}\n`;
    mensaje += `💳 Pago: ${this.metodoPago}\n\n`;

    mensaje += `🛒 *Productos:*\n`;

    items.forEach(item => {
      mensaje += `• ${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}\n`;
    });

    mensaje += `\n💰 *Total:* $${total}\n`;

    mensaje += `\n🚀 Pedido generado desde la web \n`;

    mensaje += `\n🚀 Contacta al cliente ${ this.nombreCliente }  para confirmar el pedido, Gracias \n`;

    return mensaje;
  }

}

