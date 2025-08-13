import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DataService {
  constructor(private http: HttpClient) {}

  getLines(): Observable<any[]> {
    return this.http.get<any[]>('/assets/data/lines.json');
  }

  getPrices() {
    return this.http.get<any>('/assets/data/prices.json');
  }

  getClasses() {
    return this.http.get<any[]>('/assets/data/classes.json');
  }

  getSchedules() {
    return this.http.get<any[]>('/assets/data/schedules.json');
  }

  getSchedulesByCommune(commune: string) {
    return this.getSchedules().pipe(
      map(schedules => schedules.find(s => s.commune === commune))
    );
  }

  getLineById(id: string) {
    return this.getLines().pipe(map(lines => lines.find(l => l.id === id)));
  }
}
