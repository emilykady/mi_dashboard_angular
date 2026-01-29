import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebatComponent } from '../sidebat/sidebat'; 
import { TopbarComponent } from '../topbar/topbar';

@Component({
  selector: 'app-layout',
  standalone: true,
  // Esta sección es la que soluciona los errores NG8001
  imports: [
    CommonModule,
    RouterOutlet,
    SidebatComponent,
    TopbarComponent
  ],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css'] // Si tienes estilos específicos, si no, puedes borrar esta línea
})
export class LayoutComponent {
  // Aquí puedes añadir lógica global si la necesitas más adelante
  constructor() {}
}