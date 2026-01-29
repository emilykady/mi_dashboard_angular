import { Component, OnInit } from '@angular/core'; // Añadimos OnInit
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HijoComponent } from '../hijo/hijo';
import { AlumnoService } from '../../services/alumno'; // Importa el servicio

@Component({
  selector: 'app-padre',
  standalone: true,
  imports: [CommonModule, FormsModule, HijoComponent],
  templateUrl: './padre.html'
})
export class PadreComponent implements OnInit {
  textoPadre: string = '';
  mensajeRecibido: string = '';
  
  // Aquí guardaremos lo que nos dé el servicio
  listaAlumnos: any[] = [];

  // Inyectamos el servicio en el constructor
  constructor(private alumnoService: AlumnoService) {}

  ngOnInit() {
  this.listaAlumnos = this.alumnoService.getAlumnos();
}

  recibirDelHijo(mensaje: string) {
    this.mensajeRecibido = mensaje;
  }
}