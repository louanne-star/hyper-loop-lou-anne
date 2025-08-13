import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LinesComponent } from './pages/lines/lines.component';
import { LineDetailComponent } from './pages/line-detail/line-detail.component';
import { ClassesComponent } from './pages/classes/classes.component';
import { CartComponent } from './pages/cart/cart.component';
import { SchedulesComponent } from './pages/schedules/schedules.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'lines', component: LinesComponent },
  { path: 'line/:id', component: LineDetailComponent },
  { path: 'classes', component: ClassesComponent },
  { path: 'cart', component: CartComponent },
  { path: 'schedules', component: SchedulesComponent },
  { path: '**', redirectTo: '' }
];
