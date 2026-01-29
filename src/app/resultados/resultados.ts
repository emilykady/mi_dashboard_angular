import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlumnoService } from '../services/alumno'; 
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-resultados',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './resultados.html'
})
export class ResultadosComponent {
  store = inject(AlumnoService);
  
  // Obtenemos los datos guardados en la Store (el signal)
  datos = this.store.getResultado();
}