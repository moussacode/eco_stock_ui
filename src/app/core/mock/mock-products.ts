import { Product } from '../models/product.model';

export const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'Bio-Fertilisant Alpha', quantity: 450, expiration_date: '2024-10-12', status: 'available', warehouse: {
    id: 3,
    name: 'Auchan',
    location: 'Dakar',
    capacity: 200
  }},
  { id: 2, name: 'Bio-Fertilisant Beta', quantity: 200, expiration_date: '2024-11-20', status: 'available', warehouse: {
    id: 2,
    name: 'Carrefour',
    location: 'Saint-Louis',
    capacity: 150
  }},
  { id: 3, name: 'Riz parfumé 25kg', quantity: 25, expiration_date: '2026-07-12', status: 'reserved', warehouse: {
    id: 1,
    name: 'Monoprix',
    location: 'Thies',
    capacity: 100
  }},
  { id: 4, name: 'Conserves de thon', quantity: 60, expiration_date: '2026-07-01', status: 'expired', warehouse: {
    id: 3,
    name: 'Auchan',
    location: 'Dakar',
    capacity: 200
  }},
];
