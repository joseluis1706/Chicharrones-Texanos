import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-admin-pedidos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-pedidos.component.html',
  styleUrl: './admin-pedidos.component.css'
})
export class AdminPedidosComponent {
completar(arg0: any) {
throw new Error('Method not implemented.');
}
  pedidoService: any;

  constructor(private http: HttpClient) { }
  

  pedidos: any[] = [];
  private estado: string = "PENDIENTE";
  
  pedidosPendientes: any[] = [];

  ngOnInit() {
    this.cargarPendientes();
  }

  cargarPendientes() {
    this.http.get<any[]>('http://localhost:8081/api/pedidos/pendientes')
      .subscribe(res => this.pedidosPendientes = res);
  }
}
 
  
