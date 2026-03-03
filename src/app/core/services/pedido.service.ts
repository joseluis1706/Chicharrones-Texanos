import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DetallePedido {
    producto: { id: number };
    cantidad: number;
}

export interface Pedido {
    nombreCliente: string;
    telefono: string;
    direccion: string;
    metodoPago: string;
    detalles: DetallePedido[];
}

@Injectable({
    providedIn: 'root'
})
export class PedidoService {

    private apiUrl = 'http://localhost:8081/api/pedidos';

    constructor(private http: HttpClient) { }

    crearPedido(pedido: Pedido): Observable<any> {
        return this.http.post(`${this.apiUrl}/Crear`, pedido);
    }

    getPedidosPendientes() {
        return this.http.get<any[]>(`${this.apiUrl}/pendientes`);
    }

   /*  completarPedido(id: number) {
        return this.http.put(`${this.apiUrl}/completar/${id}`, {});
    } */
}
