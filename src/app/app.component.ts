import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import {ListaTareasComponent} from './lista-tareas/lista-tareas.component';
import {NavbarComponent} from './navbar/navbar.component';
import { HeaderComponent } from './header/header.component';
import { routes } from './app.routes';
import { NavbarGfileComponent } from './navbar-gfile/navbar-gfile.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, 
    ListaTareasComponent, 
    HeaderComponent,
    NavbarGfileComponent,
    RouterLink,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'NEXURA';
}
