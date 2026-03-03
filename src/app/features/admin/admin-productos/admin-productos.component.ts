import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-productos.component.html',
})
export class AdminProductosComponent implements OnInit {

  productos: any[] = [];

  productoForm: any = {
    id: null,
    nombre: '',
    descripcion: '',
    precio: null,
    imagen: '',
    stock: null,
    activo: true
  };

  editando = false;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.http.get<any[]>('http://localhost:8081/api/productos/Listar')
      .subscribe(res => this.productos = res);
  }

  guardar() {

    if (this.editando) {

      this.http.put(`http://localhost:8081/api/productos/Actualizar/${this.productoForm.id}`, this.productoForm)
        .subscribe(() => {
          this.reset();
          this.cargarProductos();
        });

    } else {

      this.http.post('http://localhost:8081/api/productos/Crear', this.productoForm)
        .subscribe(() => {
          this.reset();
          this.cargarProductos();
        });

    }
  }

  editar(p: any) {
    this.productoForm = { ...p };
    this.editando = true;
  }

  eliminar(id: number) {
    if (confirm("¿Eliminar producto?")) {
      this.http.delete(`http://localhost:8081/api/productos/Eliminar/${id}`)
        .subscribe(() => this.cargarProductos());
    }
  }

  reset() {
    this.productoForm = {
      id: null,
      nombre: '',
      descripcion: '',
      precio: null,
      imagen: '',
      stock: null,
      activo: true
    };
    this.editando = false;
  }
}