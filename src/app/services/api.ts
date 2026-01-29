import { Injectable, signal } from '@angular/core'; 
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'; 

@Injectable({
  providedIn: 'root'
})
export class Api {
  private url = 'https://dam.colegiolitterator.es/php/bbdd.php';
  
  // El Signal que usaremos para el nombre del usuario en el header
  userSelected = signal(''); 

  constructor(private http: HttpClient) { }

  login(email: string, password: string): Observable<any> {
    return this.http.post(this.url, { usuario: email, clave: password, accion: 'validar' });
  }

  // Recibe el token y lo envía en las cabeceras para obtener los datos
  getCorredores(token: string): Observable<any[]> {
    return this.http.get<any[]>(this.url, { 
      headers: { Authorization: `Bearer ${token}` } 
    });
  }
}