import { inject, Injectable, signal } from "@angular/core";
import { Product } from "../models/product.model";
import { ProductServiceMock } from "../services/product.service.mock";
import { tap } from "rxjs";


// product.store.ts — SEULEMENT l'état, délègue au service
@Injectable({ providedIn: 'root' })
export class ProductStore {
  private productService = inject(ProductServiceMock);
  private _products = signal<Product[]>([]);
  products = this._products.asReadonly();

  fetchAll() {
    this.productService.getAll().subscribe(data=> this._products.set(data));
  }
  

  move(id: number, warehouseId: number) {
    return this.productService.move(id, warehouseId).pipe(
      tap(() => this._products.update(list =>
        list.map(p => p.id === id ? { ...p, warehouse: warehouseId } : p)
      ))
    );
  }
}