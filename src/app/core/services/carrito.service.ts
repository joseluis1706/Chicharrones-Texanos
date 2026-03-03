import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class CarritoService {

    private items: any[] = [];
    
    private cantidadSubject = new BehaviorSubject<number>(0);
    cantidad$ = this.cantidadSubject.asObservable();

    constructor() {
        const data = localStorage.getItem('carrito');
        if (data) {
            this.items = JSON.parse(data);
            this.actualizarCantidad();
        }
    }
   

    /* agregarProducto(producto: any) {
        const existe = this.items.find(p => p.id === producto.id);

        if (existe) {
            existe.cantidad++;
        } else {
            this.items.push({ ...producto, cantidad: 1 });
        }

        this.actualizarCantidad();
    } */

    agregarProducto(producto: any) {
        const existe = this.items.find(p => p.id === producto.id);

        if (existe) {
            existe.cantidad += producto.cantidad;  // 🔥 suma lo que venga
        } else {
            this.items.push({ ...producto }); // ya viene con cantidad
        }

        this.actualizarCantidad();
    }

    eliminarProducto(item: any) {
        const index = this.items.indexOf(item);
        if (index > -1) {
            this.items.splice(index, 1);
        }

        this.actualizarCantidad();
    }

    limpiarCarrito() {
        this.items = [];
        this.cantidadSubject.next(0);
        localStorage.removeItem('carrito');
    }

    obtenerItems() {
        return this.items;
    }

    obtenerSubtotal(): number {
        return this.items.reduce((total, item) => total + (item.precio * item.cantidad), 0);
    }

    private actualizarCantidad() {
        const total = this.items.reduce((t, i) => t + i.cantidad, 0);
        this.cantidadSubject.next(total);

        localStorage.setItem('carrito', JSON.stringify(this.items));
    }

    disminuirCantidad(producto: any) {
        const item = this.items.find(p => p.id === producto.id);

        if (item) {
            if (item.cantidad > 1) {
                item.cantidad--;
            } else {
                this.eliminarProducto(item);
            }
        }

        this.actualizarCantidad();
    }
}
