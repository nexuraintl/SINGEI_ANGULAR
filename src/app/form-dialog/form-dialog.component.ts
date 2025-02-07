import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Crear } from '../modelos/crear';
import { ConsumoApiCrearService } from '../servicios/consumo-api-crear.service';
import { MatDialogRef, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card'; // Import MatCardModule
import { MatSelectModule } from '@angular/material/select'; // Import MatSelectModule
import { MatSnackBar } from '@angular/material/snack-bar'; // Import MatSnackBar


@Component({
    selector: 'app-form',
    standalone: true,
    imports: [CommonModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, MatIconModule, MatCardModule, MatSelectModule, MatDialogModule], // Add MatCardModule and MatSelectModule
    templateUrl: './form-dialog.component.html', // Use a separate template file
    styleUrls: ['./form-dialog.component.css'] // Use a separate style file
})
export class FormDialogComponent {
    form: FormGroup;
    crear: Crear = {
        id: 0,
        estado: true,
        data: [],
    };
    isSubmitting = false;

    constructor(
        private dialogRef: MatDialogRef<FormDialogComponent>,
        private apiService: ConsumoApiCrearService,
        private fb: FormBuilder,
        private _snackBar: MatSnackBar // Inject MatSnackBar
    ) {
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

    removeGroup(index: number) {
        this.groups.removeAt(index);
    }

    addGroup() {
        this.groups.push(this.createGroup());
    }


    onSubmit() {
        if (this.isSubmitting) return;

        this.isSubmitting = true;
        this.crear = { ...this.crear, ...this.form.value };

        this.apiService.crearPost(this.crear).subscribe(
            response => {
                console.log("Post creado:", response);
                this.openSnackBar('Tabla creada con éxito!', 'Cerrar');
                this.crear = { id: 0, data: [], estado: true };
                this.isSubmitting = false;
                this.dialogRef.close({ successMessage: "Tabla creada con éxito!" });
            },
            error => {
                console.error("Error al crear el post:", error);
                this.openSnackBar('Error al crear la tabla. Inténtalo de nuevo.', 'Cerrar');
                this.isSubmitting = false;
            }
        );
    }
    onNoClick(): void {
      this.dialogRef.close();
    }
    openSnackBar(message: string, action: string) {
        this._snackBar.open(message, action, {
            duration: 5000, // Duration in milliseconds
            panelClass: ['success-snackbar'] // Add a custom CSS class
        });
    }
}