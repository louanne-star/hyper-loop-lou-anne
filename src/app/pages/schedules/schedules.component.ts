import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-schedules',
  standalone: true,
  imports: [CommonModule, FormsModule], // Ajoute FormsModule ici
  templateUrl: './schedules.component.html',
  styleUrls: ['./schedules.component.css']
})
export class SchedulesComponent implements OnInit {
  schedules$!: Observable<any[]>;
  selectedCommune: string = 'Nouméa';
  communes: string[] = [
    'Nouméa', 'Dumbéa', 'Païta', 'Bourail', 'Le Mont-Dore', 
    'Poindimié', 'Koné', 'Koumac', 'Lifou', 'Maré', 'Île-des-Pins'
  ];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.loadSchedules(); 
  }

  loadSchedules() {
    this.schedules$ = this.dataService.getSchedules();
  }

  selectCommune(commune: string) {
    this.selectedCommune = commune;
  }

  getDeparturesForCommune(schedules: any[], commune: string) {
    const schedule = schedules.find(s => s.commune === commune);
    return schedule ? schedule.departures : [];
  }

  getCurrentTime() {
    return new Date();
  }

  isNextDeparture(departureTime: string): boolean {
    const now = new Date();
    const [hours, minutes] = departureTime.split(':').map(Number);
    const departureDate = new Date();
    departureDate.setHours(hours, minutes, 0, 0);
    
    const diff = departureDate.getTime() - now.getTime();
    return diff > 0 && diff < 3600000; // Prochaine heure
  }

  formatTime(time: string): string {
    return time;
  }
}
