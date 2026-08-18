import { Injectable, signal, computed, inject } from '@angular/core';
import { tap, catchError, throwError } from 'rxjs';
import { Warehouse } from '../models/warehouse.model';
import { WarehouseService, AuditResponse } from '../services/warehouse.service';

@Injectable({ providedIn: 'root' })
export class WarehouseStore {
  private warehouseService = inject(WarehouseService);

  private _warehouses = signal<Warehouse[]>([]);
  private _loading = signal(false);
  private _error = signal<string | null>(null);

  warehouses = this._warehouses.asReadonly();
  loading = this._loading.asReadonly();
  error = this._error.asReadonly();

  totalWarehouses = computed(() => this._warehouses().length);

  fetchAll() {
    this._loading.set(true);
    this._error.set(null);
    this.warehouseService.getAll().subscribe({
      next: (data) => {
        this._warehouses.set(data);
        this._loading.set(false);
      },
      error: () => {
        this._error.set('Impossible de charger les entrepôts.');
        this._loading.set(false);
      },
    });
  }

  getById(id: number) {
    return this.warehouseService.getById(id).pipe(
      catchError((err) => {
        const message = err.status === 404
          ? 'Entrepôt introuvable.'
          : err.status === 401
          ? 'Vous devez être connecté pour voir cet entrepôt.'
          : 'Erreur lors du chargement de l\'entrepôt.';
        return throwError(() => new Error(message));
      })
    );
  }
  

  audit(id: number) {
    return this.warehouseService.audit(id).pipe(
      catchError((err) => {
        const message = err.status === 401
          ? 'Vous devez être connecté pour voir l\'audit.'
          : err.status === 404
          ? 'Entrepôt introuvable.'
          : 'Erreur lors du chargement de l\'audit.';
        return throwError(() => new Error(message));
      })
    );
  }

  create(payload: Partial<Warehouse>) {
    return this.warehouseService.create(payload).pipe(
      tap((newWarehouse) =>
        this._warehouses.update(list => [...list, newWarehouse])
      ),
      catchError((err) => {
        const message = err.status === 400
          ? 'Champs invalides, vérifiez le formulaire.'
          : err.status === 401
          ? 'Vous devez être connecté pour créer un entrepôt.'
          : 'Erreur lors de la création de l\'entrepôt.';
        return throwError(() => new Error(message));
      })
    );
  }

  update(id: number, payload: Partial<Warehouse>) {
    return this.warehouseService.update(id, payload).pipe(
      tap((updated) =>
        this._warehouses.update(list =>
          list.map(w => w.id === id ? updated : w)
        )
      ),
      catchError((err) => {
        const message = err.status === 404
          ? 'Entrepôt introuvable.'
          : err.status === 400
          ? 'Champs invalides, vérifiez le formulaire.'
          : err.status === 401
          ? 'Vous devez être connecté pour modifier cet entrepôt.'
          : 'Erreur lors de la modification de l\'entrepôt.';
        return throwError(() => new Error(message));
      })
    );
  }

  delete(id: number) {
    return this.warehouseService.delete(id).pipe(
      tap(() =>
        this._warehouses.update(list => list.filter(w => w.id !== id))
      ),
      catchError((err) => {
        const message = err.status === 401
          ? 'Vous devez être connecté pour supprimer cet entrepôt.'
          : err.status === 404
          ? 'Entrepôt introuvable.'
          : 'Erreur lors de la suppression de l\'entrepôt.';
        return throwError(() => new Error(message));
      })
    );
  }
}