// product.service.mock.ts
import { Injectable } from '@angular/core';
import { of, delay, throwError } from 'rxjs';
import { MOCK_PRODUCTS } from '../mock/mock-products';

@Injectable({ providedIn: 'root' })
export class ProductServiceMock {
  getAll() { return of(MOCK_PRODUCTS).pipe(delay(400)); }
  move(id: number, warehouseId: number) {
    const product = MOCK_PRODUCTS.find(p => p.id === id);

    if (product?.status === 'expired') {
      return throwError(() => ({ error: 'Ce produit est périmé. Transfert impossible.' })).pipe(delay(300));
    }

    return of({
      message: 'Produit transféré avec succès.',
      product: product?.name,
      new_warehouse: `Entrepôt ${warehouseId}`,
    }).pipe(delay(300));
  }
}