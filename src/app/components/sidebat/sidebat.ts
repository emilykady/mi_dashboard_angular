import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Api } from '../../services/api'; 

@Component({

  selector: 'app-sidebat',
  standalone: true, 
  imports: [
    CommonModule,     // Activa *ngIf, *ngFor
    RouterLink,       // Activa [routerLink]
    RouterLinkActive  // Activa routerLinkActive
  ],
  templateUrl: './sidebat.html', 
})
export class SidebatComponent {
  // Variable para las directivas
  isPagesMenuOpen: boolean = false;
  api = inject(Api);

  // Función para el Data Binding de evento
  togglePagesMenu() {
    this.isPagesMenuOpen = !this.isPagesMenuOpen;
  }
}