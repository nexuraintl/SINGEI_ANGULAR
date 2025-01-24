import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators'; 
import { Users } from '../modelos/users';

@Injectable({
  providedIn: 'root'
})
export class ConsumoApiUsersService {
  private readonly apiUrl = 'http://cameronexura.test/loader.php?lServicio=Singei&lTipo=prueba&lFuncion=importarTablas';

  constructor(private http : HttpClient) 
  {

  }

  getListado(): Observable<Users[]> {
    return this.http.get<{ success: boolean; recetas: Users[] }>(this.apiUrl)
      .pipe(
        map(response => response.recetas) 
      );
    }
  }
