import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-lines',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './lines.component.html'
})
export class LinesComponent implements OnInit {
  lines: any[] = [];
  loading = true;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getLines().subscribe(data => { this.lines = data; this.loading = false; });
  }
}
