import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { DataService } from '../../services/data.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-line-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], // <-- AJOUT RouterModule ici
  templateUrl: './line-detail.component.html'
})
export class LineDetailComponent implements OnInit {
  line: any;
  priceInfo: any;
  selectedClass = 'second';
  departures: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService,
    private cart: CartService,
    private http: HttpClient
  ) {}


  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.dataService.getLineById(id).subscribe(l => {
      this.line = l;
      this.loadDepartures(); // Charger les départs après avoir la ligne
    });
    this.dataService.getPrices().subscribe(p => this.priceInfo = p);
  }

  loadDepartures() {
    this.http.get<any[]>('assets/data/schedules.json').subscribe(schedules => {
      // On récupère tous les départs de toutes les communes pour cette ligne
      this.departures = [];
      schedules.forEach(s => {
        if (s.departures) {
          this.departures.push(
            ...s.departures
              .filter((d: any) => d.line === this.line.id)
              .map((d: any) => ({
                ...d,
                commune: s.commune
              }))
          );
        }
      });
    });
  }

  calcPrice() {
    if (!this.line || !this.priceInfo) return 0;
    const base = (this.priceInfo.baseFarePerKm || 0) * (this.line.distance_km || 0);
    const mult = (this.priceInfo.classMultiplier && this.priceInfo.classMultiplier[this.selectedClass]) || 1;
    return Math.round(base * mult);
  }

  addToCart() {
    const item = {
      id: this.line.id,
      from: this.line.from,
      to: this.line.to,
      distance_km: this.line.distance_km,
      class: this.selectedClass,
      price: this.calcPrice()
    };
    this.cart.add(item);
    alert($localize `:@@added:Ajouté au panier`);
  }
}
