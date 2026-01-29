import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-directivas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './directivas.html'
})
export class DirectivasComponent {
  // Datos para el *ngFor
  clientes = [
    { nombre: 'Hans Burger', cargo: '10x Developer', status: 'Approved', monto: '$863.45' },
    { nombre: 'Jolina Angelie', cargo: 'Unemployed', status: 'Pending', monto: '$369.95' },
    { nombre: 'Sarah Curry', cargo: 'Designer', status: 'Denied', monto: '$86.00' }
  ];

  // Para el [ngSwitch]
  pestanaActual: string = 'if';
}