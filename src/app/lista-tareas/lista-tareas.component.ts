import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { ConsumoApiService } from '../servicios/consumo-api.service';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { HttpClientModule } from '@angular/common/http';
import { MatSort } from '@angular/material/sort';
import { MatSortModule } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { FormDialogComponent } from '../form-dialog/form-dialog.component';
@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatPaginatorModule, HttpClientModule, MatSortModule, MatDialogModule,
  ],
  templateUrl: './lista-tareas.component.html',
  styleUrls: ['./lista-tareas.component.css'],
})
export class ListaTareasComponent implements OnInit {
  displayedColumns: string[] = ['id', 'nombre', 'descripcion', 'estado']; // Ajusta las columnas según tus datos
  dataSource = new MatTableDataSource<any>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private servicioApi: ConsumoApiService, private dialog: MatDialog) {}


  ngOnInit(): void {
    this.getListadoTareas();
  }

  getListadoTareas() {
    this.servicioApi.getListado().subscribe((datos) => {
      this.dataSource.data = datos;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
      console.log(this.dataSource.data);
    });
  }

  successMessage: string = ''; // Nueva variable para mostrar el mensaje

openCreateTableDialog() {
  const dialogRef = this.dialog.open(FormDialogComponent, {
    width: '400px'
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result?.successMessage) {
      this.successMessage = result.successMessage; // Guardar el mensaje de éxito
    }
    this.getListadoTareas(); // Actualizar la tabla
  });
}


}
