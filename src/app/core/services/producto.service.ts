import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Producto {
    stock: number;
    activo: any;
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

    private apiUrl = 'assets/data/productos.json';

    constructor(private http: HttpClient) { }

    listar(): Observable<Producto[]> {
        return this.http.get<Producto[]>(this.apiUrl);
    }

}