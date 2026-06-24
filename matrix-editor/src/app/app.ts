import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  n = 0;

  matrix: number[][] = [];

  displayMatrix: number[][] = [];

  editedCells = new Set<string>();

  ngOnInit() {

    const savedMatrix =
      localStorage.getItem('matrixData');

    const savedSize =
      localStorage.getItem('matrixSize');

    if (savedMatrix && savedSize) {

      this.n = Number(savedSize);

      this.matrix =
        JSON.parse(savedMatrix);

      this.displayMatrix =
        this.matrix.map(row => [...row]);
    }
  }

  generateMatrix() {

    if (this.n <= 0) {
      alert('Please enter a value greater than 0');
      return;
    }

    this.matrix = [];

    this.displayMatrix = [];

    this.editedCells.clear();

    for (let i = 0; i < this.n; i++) {

      const row: number[] = [];

      for (let j = 0; j < this.n; j++) {
        row.push(0);
      }

      this.matrix.push(row);
    }
  }

  markEdited(row: number, col: number) {

    const key = `${row}-${col}`;

    this.editedCells.add(key);
  }

  isEdited(row: number, col: number): boolean {

    return this.editedCells.has(`${row}-${col}`);
  }

  updateMatrix() {

    this.displayMatrix =
      this.matrix.map(row => [...row]);

    localStorage.setItem(
      'matrixData',
      JSON.stringify(this.matrix)
    );

    localStorage.setItem(
      'matrixSize',
      this.n.toString()
    );

    console.log('Updated Matrix:', this.displayMatrix);
  }

  resetMatrix() {

    this.n = 0;

    this.matrix = [];

    this.displayMatrix = [];

    this.editedCells.clear();

    localStorage.removeItem('matrixData');
    localStorage.removeItem('matrixSize');
  }
}