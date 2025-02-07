import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { Tarea } from '../modelos/tarea';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConsumoApiService {
  
  private readonly apiUrl = `${environment.apiUrl}?lServicio=Singei&lTipo=service&lFuncion=obtenerTabla`;

  constructor(private http : HttpClient) 
  {

  }

  
  getListado(): Observable<Tarea[]> {
    console.log('Iniciando solicitud a:', this.apiUrl);
    return this.http.get<Tarea[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Error al obtener el listado:', error);
        return throwError(() => new Error(`No se pudo obtener el listado de tareas: ${error.message}`));
      })
    );
  }
  
}
