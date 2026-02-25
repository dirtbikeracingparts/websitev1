import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-politica-index',
  standalone: false,
  templateUrl: './politica-index.html',
  styleUrl: './politica-index.css',
})
export class PoliticaIndex {
constructor(public dialogRef: MatDialogRef<PoliticaIndex>) {}

}
