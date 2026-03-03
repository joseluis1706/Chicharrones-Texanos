import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-reportes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-reportes.component.html',
  styleUrl: './admin-reportes.component.css'
})
export class AdminReportesComponent {

  constructor(private http: HttpClient) { }

  reportes: any[] = [];

  ngOnInit() {
    this.cargarReporte();
  }

  cargarReporte() {
    this.http.get('http://localhost:8081/admin/reportes/dias-mas-ventas')
      .subscribe((res: any) => this.reportes = res);
  }

}
