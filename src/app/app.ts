import { Component } from '@angular/core';
import { LayoutComponent } from './components/layout/layout'; // Revisa que la ruta sea correcta

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LayoutComponent], // Importamos el Layout aquí
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'mi-proyecto-angular';
}