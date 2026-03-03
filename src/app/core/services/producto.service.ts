import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Producto {
    stock: number;
    activo: unknown;
    id: number;
    nombre: string;
    precio: number;
    descripcion: string;
    imagen: string;
    cantidad: number;
}

@Injectable({
    providedIn: 'root'
})
export class ProductoService {

    private apiUrl = 'http://localhost:8081/api/productos/Listar';

    constructor(private http: HttpClient) { }

    listar(): Observable<Producto[]> {
        return this.http.get<Producto[]>(this.apiUrl);
    }
}
