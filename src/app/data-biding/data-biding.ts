import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para el [(ngModel)]

@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './data-biding.html'
})
export class DataBindingComponent {
  // Para Interpolación e Input
  nombre: string = '';
  contador: number = 0;
  
  // Para Property Binding (ngIf)
  mostrarImagen: boolean = true;
  urlImagen: string = 'https://angular.io/assets/images/logos/angular/angular.svg';

  sumar() {
    this.contador++;
  }

  toggleImagen() {
    this.mostrarImagen = !this.mostrarImagen;
  }
}