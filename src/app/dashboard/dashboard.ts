import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  stats = [
  {
    title: 'Total Products',
    value: '1,284'
  },
  {
    title: 'Total Entrepôt',
    value: '74'
  },
  {
    title: 'Total Produit Disponible',
    value: '300'
  },
  {
    title: 'Total Stock',
    value: '1,284'
  }
];


warehouses = [
  {
    name: 'Auchan Yoff',
    location: 'Dakar',
    capacity: 82,
    used: '4,100',
    total: '5,000'
  },
  {
    name: 'Decathlon',
    location: 'Dakar',
    capacity: 45,
    used: '1,350',
    total: '3,000'
  },
  {
    name: 'DHL Senegal',
    location: 'Dakar',
    capacity: 91,
    used: '2,275',
    total: '2,500'
  }
];
}
