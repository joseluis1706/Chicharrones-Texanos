import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {

  currentIndex = 0;

  slides = [
    {
      img: 'assets/img/inicio.jpg',
      titulo: 'Sabor 100% TEXANO',
      descripcion: 'Los mejores chicharrones dieteticos de la zona'
    },
    {
      img: 'assets/img/inicio_3.jpg',
      titulo: 'Offf Carajo Barbaridad',
      descripcion: 'Disfruta De un Delicioso Chicharrón Texano '
    },
    {
      img: 'assets/img/inicio_4.jpg',
      titulo: 'Calidad Premium',
      descripcion: 'Ingredientes frescos todos los días'
    }
  ];

  cards = [
    {
      img: 'assets/img/producto4.jpg',
      titulo: 'Ingredientes Frescos',
      descripcion: 'Seleccionamos los mejores ingredientes del mercado.'
    },
    {
      img: 'assets/img/producto1.jpg',
      titulo: 'Recetas Artesanales',
      descripcion: 'Sabor único con nuestra salsa especial.'
    },
    {
      img: 'assets/img/producto3.jpg',
      titulo: 'Entrega Rápida',
      descripcion: 'Tu pedido caliente y fresco en minutos.'
    }
  ];

  reviews = [
    {
      nombre: 'Carlos M.',
      comentario: 'Los mejores chicharrones de la zona.'
    },
    {
      nombre: 'Andrea P.',
      comentario: 'Excelente atención y chicharrones deliciosos.'
    },
    {
      nombre: 'Luis R.',
      comentario: 'Siempre vuelvo por el sabor increíble.'
    }
  ];

  ngOnInit() {
    setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentIndex =
      (this.currentIndex + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentIndex =
      (this.currentIndex - 1 + this.slides.length) % this.slides.length;
  }
}