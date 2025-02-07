import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'navbar-gfile',
  imports: [CommonModule, NgbCollapse, RouterModule],
  templateUrl: './navbar-gfile.component.html',
  styleUrl: './navbar-gfile.component.css'
})
export class NavbarGfileComponent {

  isCollapsed1 = true;
  isCollapsed2 = true;

}
