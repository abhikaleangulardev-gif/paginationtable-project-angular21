import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PaginatinTable } from "./component/paginatin-table/paginatin-table";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, PaginatinTable],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('basicPaginationTable');
}
