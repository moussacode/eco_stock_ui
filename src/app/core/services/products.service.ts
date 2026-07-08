// product.service.ts — SEULEMENT les appels HTTP, aucun state

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/products`;

  getAll() { return this.http.get<Product[]>(this.apiUrl); }
  
  move(id: number, warehouseId: number) {
    return this.http.post(`${this.apiUrl}/${id}/move/`, { warehouse: warehouseId });
  }
}