import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hijo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hijo.html', 
  styleUrls: ['./hijo.css']
})
export class HijoComponent {
  @Input() mensajeDesdePadre: string = ''; 
  @Output() respuestaHijo = new EventEmitter<string>(); 

  textoHijo: string = '';

  enviarAlPadre() {
    this.respuestaHijo.emit(this.textoHijo);
  }
}