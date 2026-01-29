import { Routes } from '@angular/router';

// IMPORTACIONES NECESARIAS (Revisa que las carpetas se llamen así)
import { DataBindingComponent } from './data-biding/data-biding'; 
import { DirectivasComponent } from './directivas/directivas';
import { PadreComponent } from './comunicaciones/padre/padre';
import { Form } from './form/form';
import { ResultadosComponent } from './resultados/resultados';
import { PeticionesHttpComponent } from './components/peticiones-http/peticiones-http';

export const routes: Routes = [
  { path: 'data-binding', component: DataBindingComponent },
  { path: 'directivas', component: DirectivasComponent },
  { path: 'comunicaciones', component: PadreComponent },
  { path: 'form', component: Form },
  { path: 'form-resultado', component: ResultadosComponent }, 
  // Ruta por defecto
  { path: '', redirectTo: 'data-binding', pathMatch: 'full' },
  { path: 'peticiones-http', component: PeticionesHttpComponent }
];