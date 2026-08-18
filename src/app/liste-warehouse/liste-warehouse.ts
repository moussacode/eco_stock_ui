import { Component, inject, signal, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideEye, LucidePencil, LucideTrash, LucideMapPin } from '@lucide/angular';
import { WarehouseStore } from '../core/store/warehouse.store';
import { Warehouse } from '../core/models/warehouse.model';
import { createPagination } from '../shared/utils/pagination.util';

@Component({
  selector: 'app-liste-warehouse',
  standalone: true,
  imports: [LucideEye, LucidePencil, LucideTrash, LucideMapPin, RouterLink],
  templateUrl: './liste-warehouse.html',
  styleUrl: './liste-warehouse.css',
})
export class ListeWarehouse implements OnInit {
  warehouseStore = inject(WarehouseStore);
  private router = inject(Router);

  warehouses = this.warehouseStore.warehouses;
  loading = this.warehouseStore.loading;
  error = this.warehouseStore.error;

  pages = [1, 2, 3];

  // État pour la modale de confirmation de suppression
  warehouseToDelete = signal<Warehouse | null>(null);
  deleteError = signal<string | null>(null);
  deleting = signal(false);


  pagination = createPagination(this.warehouseStore.warehouses, 2);

  ngOnInit() {
    this.warehouseStore.fetchAll();
  }

  goToDetail(id: number) {
    this.router.navigate(['/warehouses', id]);
  }

  goToEdit(id: number) {
    this.router.navigate(['/warehouses', id, 'edit']);
  }

  askDelete(warehouse: Warehouse) {
    this.deleteError.set(null);
    this.warehouseToDelete.set(warehouse);
  }

  cancelDelete() {
    this.warehouseToDelete.set(null);
  }

  confirmDelete() {
    const warehouse = this.warehouseToDelete();
    if (!warehouse) return;

    this.deleting.set(true);
    this.warehouseStore.delete(warehouse.id).subscribe({
      next: () => {
        this.deleting.set(false);
        this.warehouseToDelete.set(null);
      },
      error: (err: Error) => {
        this.deleting.set(false);
        this.deleteError.set(err.message);
      },
    });
  }
}