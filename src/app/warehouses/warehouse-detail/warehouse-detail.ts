import { Component, computed, inject, Input, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { WarehouseStore } from '../../core/store/warehouse.store';
import { ProductStore } from '../../core/store/product.store';

@Component({
  selector: 'app-warehouse-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './warehouse-detail.html',
  styleUrl: './warehouse-detail.css',
})
export class WarehouseDetail implements OnInit {
  @Input() id!: string;

  private router = inject(Router);
  warehouseStore = inject(WarehouseStore);
  productStore = inject(ProductStore);

  warehouse = computed(() =>
    this.warehouseStore.warehouses().find(w => w.id === Number(this.id))
  );

  // Produits liés à cet entrepôt, calculés depuis le ProductStore déjà chargé
  warehouseProducts = computed(() =>
    this.productStore.products().filter(p => p.warehouse.id === Number(this.id))
  );

  // Répartition par statut, pour la section audit
  availableCount = computed(() =>
    this.warehouseProducts().filter(p => p.status === 'available').length
  );
  reservedCount = computed(() =>
    this.warehouseProducts().filter(p => p.status === 'reserved').length
  );
  expiredCount = computed(() =>
    this.warehouseProducts().filter(p => p.status === 'expired').length
  );
  totalProducts = computed(() => this.warehouseProducts().length);

  // Audit officiel depuis l'API (GET /warehouses/{id}/audit/)
  auditTotal = signal<number | null>(null);
  auditError = signal<string | null>(null);

  // Suppression
  showDeleteModal = signal(false);
  deleteError = signal<string | null>(null);
  deleting = signal(false);

  ngOnInit() {
    if (!this.warehouseStore.warehouses().length) {
      this.warehouseStore.fetchAll();
    }
    if (!this.productStore.products().length) {
      this.productStore.fetchAll();
    }
    this.loadAudit();
  }

  loadAudit() {
    this.warehouseStore.audit(Number(this.id)).subscribe({
      next: (res) => this.auditTotal.set(res.total_products),
      error: (err: Error) => this.auditError.set(err.message),
    });
  }

  goToEdit() {
    this.router.navigate(['/warehouses', this.id, 'edit']);
  }

  askDelete() {
    this.deleteError.set(null);
    this.showDeleteModal.set(true);
  }

  cancelDelete() {
    this.showDeleteModal.set(false);
  }

  confirmDelete() {
    this.deleting.set(true);
    this.warehouseStore.delete(Number(this.id)).subscribe({
      next: () => {
        this.deleting.set(false);
        this.router.navigate(['/warehouses']);
      },
      error: (err: Error) => {
        this.deleting.set(false);
        this.deleteError.set(err.message);
      },
    });
  }
}