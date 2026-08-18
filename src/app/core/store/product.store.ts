import { inject, Injectable, signal } from "@angular/core";
import { Product } from "../models/product.model";

import { catchError, tap, throwError } from "rxjs";
import { ProductService } from "../services/products.service";


// product.store.ts — SEULEMENT l'état, délègue au service
@Injectable({ providedIn: 'root' })
export class ProductStore {
  private productService = inject(ProductService);
  private _products = signal<Product[]>([]);
  products = this._products.asReadonly();
  private _loading = signal(false);
  loading = this._loading.asReadonly();

  fetchAll() {
    this._loading.set(true);
    this.productService.getAll().subscribe({
      next: (data) => {
        this._products.set(data);
        this._loading.set(false);
      },
      error: () => {
        this._loading.set(false);
      }
    });
  }

  
  getById(id: number) {
    return this.productService.getById(id).pipe(
      catchError((err) => {
        const message = err.status === 404
          ? 'Produit introuvable.'
          : 'Erreur lors du chargement du produit.';
        return throwError(() => new Error(message));
      })
    );
  }


    create(product: Partial<Product>) {
    return this.productService.create(product as Product).pipe(
      tap((newProduct) => this._products.update(list => [...list, newProduct])),
      catchError((err) => {
        const message = err.status === 400
          ? 'Champs invalides, vérifiez le formulaire.'
          : err.status === 401
          ? 'Vous devez être connecté pour ajouter un produit.'
          : 'Erreur lors de la création du produit.';
        return throwError(() => new Error(message));
      })
    );
  }



  update(id: number, product: Partial<Product>) {
    return this.productService.update(id, product as Product).pipe(
      tap((updated) => this._products.update(list =>
        list.map(p => p.id === id ? updated : p)
      )),
      catchError((err) => {
        const message = err.status === 404
          ? 'Produit introuvable.'
          : err.status === 400
          ? 'Champs invalides, vérifiez le formulaire.'
          : 'Erreur lors de la modification du produit.';
        return throwError(() => new Error(message));
      })
    );
  }

  move(id: number, warehouseId: number) {
  return this.productService.move(id, warehouseId).pipe(
    tap((res) => {
      this._products.update(list =>
        list.map(p => p.id === id ? res.product : p) // ← remplace directement par l'objet à jour reçu
      );
    }),
    catchError((err) => {
      const message = err.error?.error ?? 'Erreur lors du transfert.';
      return throwError(() => new Error(message));
    })
  );
}
delete(id: number) {
    return this.productService.delete(id).pipe(
      tap(() =>
        this._products.update(list => list.filter(p => p.id !== id))
      ),
      catchError((err) => {
        const message = err.status === 401
          ? 'Vous devez être connecté pour supprimer ce produit.'
          : err.status === 404
          ? 'Produit introuvable.'
          : 'Erreur lors de la suppression du produit.';
        return throwError(() => new Error(message));
      })
    );
  }
}