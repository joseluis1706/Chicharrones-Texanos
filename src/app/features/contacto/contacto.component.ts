import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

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
      'https://www.google.com/maps?q=Monserrate,Colombia&output=embed'
    );
  }

  nombre: string = '';
  correo: string = '';
  mensaje: string = '';

  enviarWhatsApp() {

    const numero = '573167585349'; // ⚠️ SIN + ni espacios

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
