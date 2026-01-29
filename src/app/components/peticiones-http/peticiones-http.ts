import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { Api } from '../../services/api'; 

@Component({
  selector: 'app-peticiones-http',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './peticiones-http.html', 
  styleUrl: './peticiones-http.css'
})
export class PeticionesHttpComponent {
  api = inject(Api);
  email = '';
  password = '';
  listaCorredores: any[] = []; 

  hacerLogin() {
  // email y password tengan contenido
  if (!this.email || !this.password) {
    alert('Por favor, rellena los campos');
    return;
  }

  this.api.login(this.email, this.password).subscribe({
    next: (res: any) => {
      console.log('Respuesta completa:', res);
      
      // Si la API acepta cualquier cosa, comprueba qué devuelve. 
      // Si no devuelve un 'token', usa el 'status'
      if (res.status == 1 || res.token || res.access === "") { 
        console.log('Entrando...');
        this.api.userSelected.set(this.email); 
  
        // Si no hay token real, enviamos uno inventado para probar la tabla
        const tokenValido = res.token || 'token-de-prueba';
        this.cargarCorredores(tokenValido);
      } else {
        alert('Error en la respuesta del servidor');
      }
    },
    error: (err) => {
      console.error('Error de conexión', err);
    }
  });
}

  cargarCorredores(token: string) {
  this.api.getCorredores(token).subscribe((res: any) => {
    console.log('¿Qué ha llegado?', res);
    this.listaCorredores = res.data || res; 
    
    if (this.listaCorredores.length === 0) {
      console.warn('La lista ha llegado vacía del servidor');
    }
  });
}
}