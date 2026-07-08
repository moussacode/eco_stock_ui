import { Injectable, signal, computed, inject } from '@angular/core';
import { tap } from 'rxjs';
import { Warehouse } from '../models/warehouse.model';
import { WarehouseService } from '../services/warehouse.service';


@Injectable({ providedIn: 'root' })
export class WarehouseStore {
  private warehouseService = inject(WarehouseService);

  private _warehouses = signal<Warehouse[]>([]);
  private _loading = signal(false);

  warehouses = this._warehouses.asReadonly();
  loading = this._loading.asReadonly();
  totalWarehouses = computed(() => this._warehouses().length);

  fetchAll() {
    this._loading.set(true);
    this.warehouseService.getAll().subscribe({
      next: (data) => { this._warehouses.set(data); this._loading.set(false); },
      error: () => this._loading.set(false),
    });
  }
}