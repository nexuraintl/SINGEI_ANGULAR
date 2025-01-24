import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { ListaTareasComponent } from './lista-tareas/lista-tareas.component';

export const routes: Routes = [
    // {
    //   path: 'administrar',
    //   component: AdminpublicacionesComponent,
    //   children: [
    //     { path: '', redirectTo: 'editar', pathMatch: 'full' },
    //     // { path: 'editar', component: EditarpublicacionesComponent },
    //     // { path: 'crear', component: CrearPublicacionesComponent }
    //   ]
    // },
    // Otras rutas de la aplicación
    { path: 'inicio', component: ListaTareasComponent },
    { path: '**', redirectTo: 'inicio' } // Ruta por defecto si no se encuentra la ruta
  ];
