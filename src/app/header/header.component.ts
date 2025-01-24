import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

    apps = [
        [
          { name: 'Panel de Administración', img: 'assets/logo-nexura.jpg', url: '/admin' },
          { name: 'Correo', img: 'assets/media/img/new/gmail.png', url: 'https://mail.google.com/mail' },
          { name: 'Calendario', img: 'assets/media/img/new/google_calendar.png', url: 'https://www.google.com/calendar' },
        ],
        [
          { name: 'Drive', img: 'assets/media/img/new/google_drive.png', url: 'https://drive.google.com' },
          { name: 'Documentos', img: 'assets/media/img/new/google_docs.png', url: 'https://docs.google.com/document/?usp=docs_ald' },
          { name: 'Hojas de cálculo', img: 'assets/media/img/new/google_sheets.png', url: 'https://docs.google.com/spreadsheets/?usp=sheets_ald' },
        ],
        [
          { name: 'Presentaciones', img: 'assets/media/img/new/google_presentations.png', url: 'https://docs.google.com/presentation/?usp=slides_ald' },
        ],
      ];
    
    toggleSidebar() {
    console.log('Toggle sidebar');
    }

}