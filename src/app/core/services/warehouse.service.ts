// warehouse.service.ts — SEULEMENT les appels (simulés pour l'instant), aucun state
import { Injectable } from '@angular/core';
import { of, delay, throwError } from 'rxjs';
import { Warehouse } from '../models/warehouse.model';
import { MOCK_WAREHOUSES } from '../mock/mock-warehouses';

@Injectable({ providedIn: 'root' })
export class WarehouseService {
  //SIMULATION 

  getAll() {
    return of(MOCK_WAREHOUSES).pipe(delay(400));
  }

  getById(id: number) {
    const warehouse = MOCK_WAREHOUSES.find(w => w.id === id);
    if (!warehouse) {
      return throwError(() => ({ error: 'Entrepôt introuvable.' })).pipe(delay(200));
    }
    return of(warehouse).pipe(delay(300));
  }
}