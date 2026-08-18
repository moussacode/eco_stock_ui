// warehouse.service.ts — appels HTTP réels vers le backend Django
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Warehouse } from '../models/warehouse.model';
import { environment } from '../../environments/environment';

export interface AuditResponse {
  warehouse: string;
  location: string;
  total_products: number;
}

@Injectable({ providedIn: 'root' })
export class WarehouseService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/warehouses`;

  getAll() {
    return this.http.get<Warehouse[]>(`${this.apiUrl}/`);
  }

  getById(id: number) {
    return this.http.get<Warehouse>(`${this.apiUrl}/${id}/`);
  }

  create(warehouse: Partial<Warehouse>) {
    return this.http.post<Warehouse>(`${this.apiUrl}/`, warehouse);
  }

  update(id: number, warehouse: Partial<Warehouse>) {
    return this.http.put<Warehouse>(`${this.apiUrl}/${id}/`, warehouse);
  }

  delete(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}/`);
  }

  audit(id: number) {
    return this.http.get<AuditResponse>(`${this.apiUrl}/${id}/audit/`);
  }
}