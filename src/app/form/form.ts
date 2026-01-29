import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AlumnoService } from '../services/alumno'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule], 
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  store = inject(AlumnoService); 
  router = inject(Router); 
  practicaForm = new FormGroup({
    nombre: new FormControl('', Validators.required),
    apellido1: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    telefono: new FormControl('', Validators.required),
    pais: new FormControl('', Validators.required),
    fechaNacimiento: new FormControl('', Validators.required),
    comentarios: new FormControl('', Validators.required),
    // Para checkboxes obligatorios usa requiredTrue
    aceptoPolitica: new FormControl(false, Validators.requiredTrue), 
  });

  enviarFormulario() {
    if (this.practicaForm.valid) {
      // Guardamos en la "store 
      this.store.setResultado(this.practicaForm.value); 
      this.router.navigate(['/form-resultado']); 
    }
  }
}