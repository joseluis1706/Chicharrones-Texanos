import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../../core/services/producto.service';
import { PedidoService } from '../../../core/services/pedido.service';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  totalProductos = 0;
  activos = 0;
  sinStock = 0;

  pendientes = 0;
  entregados = 0;

  diaMasVentas = '';

  constructor(
    private productoService: ProductoService,
    private pedidoService: PedidoService,
    private router: Router,
    private http: HttpClient
  ) { }

  ngOnInit() {
    this.cargarProductos();
    this.cargarPedidos();
    //this.obtenerDiaTop();
  }

  cargarProductos() {
    this.productoService.listar().subscribe(data => {
      this.totalProductos = data.length;
      this.activos = data.filter(p => p.activo).length;
      this.sinStock = data.filter(p => p.stock == 0).length;
    });
  }

  cargarPedidos() {
    this.pedidoService.getPedidosPendientes().subscribe(data => {
      this.pendientes = data.length;
    });

    /* this.pedidoService.getPedidosEntregados().subscribe(data => {
      this.entregados = data.length;
    }); */
  }

  verPedidosPendientes() {
    this.router.navigate(['/admin/pedidos']);
  }

  irProductos() {
    this.router.navigate(['/admin/productos']);
  }

  /* obtenerDiaTop() {
    this.pedidoService.getDiaMasVentas().subscribe(dia => {
      this.diaMasVentas = dia;
    }); */
  }

