import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Crear } from '../modelos/crear';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConsumoApiCrearService {
  private readonly apiUrl = `${environment.apiUrl}?lServicio=Singei&lTipo=service&lFuncion=saveTabla`;

  constructor(private http : HttpClient) 
  {

  }
  
  crearPost(crear: Crear): Observable<Crear> {
    return this.http.post<Crear>(this.apiUrl, crear, {
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
    });
  }
}
