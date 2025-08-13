import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-classes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './classes.component.html'
})
export class ClassesComponent implements OnInit {
  classes: any[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getClasses().subscribe(d => this.classes = d);
  }
}
