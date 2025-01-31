import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Crear } from '../modelos/crear';
import { ConsumoApiCrearService } from '../servicios/consumo-api-crear.service';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  template: `
    <h2>Formulario Dinámico</h2>
    <div *ngIf="successMessage" class="alert alert-success" role="alert" style="margin-top: 20px;">
      {{ successMessage }}
    </div>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <div formArrayName="groups">
        <div *ngFor="let group of groups.controls; let i = index" [formGroupName]="i" class="field-group">
          <mat-form-field>
            <mat-label>Nombre de tabla</mat-label>
            <input matInput type="text" formControlName="1">
          </mat-form-field>
          <mat-form-field>
            <mat-label>Nombre campo</mat-label>
            <input matInput type="text" formControlName="3">
          </mat-form-field>
          <mat-form-field>
            <mat-label>Tipo Campo</mat-label>
            <input matInput type="text" formControlName="4">
          </mat-form-field>
          <mat-form-field>
            <mat-label>Descripción</mat-label>
            <input matInput type="text" formControlName="2">
          </mat-form-field>
        </div>
      </div>
      <button mat-button type="button" (click)="addGroup()">Añadir Grupo</button>
      <button mat-button type="submit">Guardar</button>
    </form>
  `,
  styles: [`.field-group { margin-bottom: 16px; border-bottom: 1px solid #ccc; padding-bottom: 8px; }`]
})
export class FormDialogComponent {
  form: FormGroup;

  crear: Crear = {
    id: 0,
    estado: true,
    data: [],
  };

  successMessage: string = '';

  constructor(private dialogRef: MatDialogRef<FormDialogComponent>,private apiService: ConsumoApiCrearService, private fb: FormBuilder) {
    this.form = this.fb.group({
      groups: this.fb.array([this.createGroup()])
    });
  }

  get groups(): FormArray {
    return this.form.get('groups') as FormArray;
  }

  createGroup(): FormGroup {
    return this.fb.group({
      1: [''],
      3: [''],
      4: [''],
      2: [''],
    });
  }

  addGroup() {
    this.groups.push(this.createGroup());
  }


  isSubmitting = false;

  onSubmit() {
    if (this.isSubmitting) return;

    this.isSubmitting = true;
    this.crear = { ...this.crear, ...this.form.value };

    this.apiService.crearPost(this.crear).subscribe(
      response => {
        console.log("Post creado:", response);
        this.successMessage = "Tabla creada con éxito!";
        this.crear = { id: 0, data: [], estado: true };
        this.isSubmitting = false;

        this.dialogRef.close({ successMessage: "Tabla creada con éxito!" });
      },
      error => {
        console.error("Error al crear el post:", error);
        this.successMessage = "Error al crear la publicación. Inténtalo de nuevo.";
        this.isSubmitting = false;
      }
    );
  }

}
