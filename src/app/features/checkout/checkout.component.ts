import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CarritoService } from '../../core/services/carrito.service';
import { PedidoService } from '../../core/services/pedido.service';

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

  constructor(
    private carritoService: CarritoService,
    private pedidoService: PedidoService,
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
      this.nombreCliente.trim() !== '' &&
      this.telefono.trim() !== '' &&
      this.direccion.trim() !== '' &&
      this.carritoService.obtenerItems().length > 0 &&
      !this.cargando
    );
  }

  confirmarPedido() {    

    if (this.cargando) return; // 🔥 evita doble clic

    if (!this.formularioValido()) {
      this.mensaje = 'Completa todos los campos';
      return;
    }

    this.cargando = true;
    this.mensaje = '';

    const detalles = this.carritoService.obtenerItems().map(item => ({
      producto: { id: item.id },
      cantidad: item.cantidad,
      precio: item.precio
    }));


    const pedido = {
      nombreCliente: this.nombreCliente,
      telefono: this.telefono,
      direccion: this.direccion,
      metodoPago: this.metodoPago,
      detalles: detalles
    };

    this.pedidoService.crearPedido(pedido).subscribe({
      next: (pedidoCreado) => {

        // 1️⃣ Limpiar carrito
        this.carritoService.limpiarCarrito();

        // 2️⃣ Limpiar resumen local
        this.items = [];
        this.subtotal = 0;
        this.total = 0;

        // 3️⃣ Reset formulario
       // this.form.reset();

        const mensaje = this.generarMensajeWhatsApp(pedidoCreado);
        const numero = "573013829578"; // tu numero real

        const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

        window.open(url, '_blank');

        // 🔥 1. Limpiar carrito
        this.carritoService.limpiarCarrito();

        // 🔥 2. Limpiar campos del cliente
        this.nombreCliente = '';
        this.telefono = '';
        this.direccion = '';
        this.metodoPago = 'EFECTIVO';
        this.cargando = false;

        // 🔥 3. Mostrar mensaje
        this.mensaje = 'Pedido realizado con éxito 🎉';
        this.cargando = false;

        // 🔥 4. Redirigir (puedes cambiar la ruta si quieres)
         /*  setInterval(() => {
            this.router.navigate(['/']);
          }, 3000); */         

      },
      error: () => {
        this.mensaje = 'Error al procesar el pedido';
        this.cargando = false;
      }
    });
  }
  generarMensajeWhatsApp(pedido: any): string {

    let mensaje = `🧾 *NUEVO PEDIDO*\n\n`;
    mensaje += `📦 Pedido #: ${pedido.codigo}\n`;
    mensaje += `👤 Cliente: ${pedido.nombreCliente}\n`;
    mensaje += `📍 Dirección: ${pedido.direccion}\n`;
    mensaje += `📞 Teléfono: ${pedido.telefono}\n\n`;

    mensaje += `🛒 *Productos:*\n`;

    pedido.detalles.forEach((item: any) => {
      mensaje += `• ${item.producto.nombre} x${item.cantidad} - $${item.precio}\n`;
    });

    mensaje += `\n💰 *Total:* $${pedido.total}\n`;
    mensaje += `\n🚀 Pedido generado desde la web`;

    return mensaje;
  }

}

