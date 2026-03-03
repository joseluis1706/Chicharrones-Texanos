import { Routes } from '@angular/router';
import { ProductosComponent } from './features/productos/productos.component';
import { CarritoComponent } from './features/carrito/carrito.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { InicioComponent } from './features/inicio/inicio.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { ContactoComponent } from './features/contacto/contacto.component';
import { AdminProductosComponent } from './features/admin/admin-productos/admin-productos.component';
import { AdminDashboardComponent } from './features/admin/admin-dashboard/admin-dashboard.component';
import { AdminPedidosComponent } from './features/admin/admin-pedidos/admin-pedidos.component';
import { AdminReportesComponent } from './features/admin/admin-reportes/admin-reportes.component';

export const routes: Routes = [
    { path: "", component: InicioComponent}, 
    { path: 'productos', component: ProductosComponent },
    { path: 'carrito', component: CarritoComponent },
    { path: 'checkout', component: CheckoutComponent },
    { path: 'navbar', component: NavbarComponent },
    { path: 'contacto', component: ContactoComponent },

    {
        path: 'admin',
        children: [
            { path: '', component: AdminDashboardComponent },
            { path: 'productos', component: AdminProductosComponent },
            { path: 'pedidos', component: AdminPedidosComponent },
            { path: 'reportes', component: AdminReportesComponent }
        ]
    }
];


