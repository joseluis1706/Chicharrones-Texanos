import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';


@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.component.html',
  styleUrls: ["./contacto.component.css"]
})
export class ContactoComponent {

  mapaUrl: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {
    this.mapaUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.google.com/maps/embed?pb=!4v1771800268208!6m8!1m7!1sfCBcn_69zSJjB436d8qrtQ!2m2!1d10.25070889168008!2d-75.33983747668013!3f299.1930862298712!4f-1.0222922427475964!5f0.7820865974627469'
    );
  }

  nombre: string = '';
  correo: string = '';
  mensaje: string = '';

  enviarWhatsApp() {

    const numero = '573013829578'; // ⚠️ SIN + ni espacios

    const texto = `
Hola Texanos 🍔🔥

Nombre: ${this.nombre}
Correo: ${this.correo}
Mensaje: ${this.mensaje}
  `;

    const mensajeCodificado = encodeURIComponent(texto);

    const url = `https://wa.me/${numero}?text=${mensajeCodificado}`;

    window.open(url, '_blank');
  }

}
