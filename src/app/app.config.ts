import { ApplicationConfig } from '@angular/core'; // Limpiamos imports que no uses
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http'; // <--- IMPORTANTE
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), 
    provideHttpClient(), 
    provideClientHydration(withEventReplay())
  ]
};