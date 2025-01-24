import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Tarea } from '../modelos/tarea';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConsumoApiService {
  private readonly apiUrl = `${environment.apiUrl}?lServicio=Singei&lTipo=service&lFuncion=obtenerDatos`;

  constructor(private http : HttpClient) 
  {

  }

  getListado() : Observable<Tarea[]>{
    return this.http.get<Tarea[]>(this.apiUrl);
  }
}
