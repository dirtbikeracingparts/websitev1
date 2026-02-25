import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-terminos-index',
  standalone: false,
  templateUrl: './terminos-index.html',
  styleUrl: './terminos-index.css',
})
export class TerminosIndex {
constructor(public dialogRef: MatDialogRef<TerminosIndex>) {}
}
