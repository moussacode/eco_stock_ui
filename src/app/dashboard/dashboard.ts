import { Component, inject, computed, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { WarehouseStore } from '../core/store/warehouse.store';
import { ProductStore } from '../core/store/product.store';

import { StatusDonutChart } from '../shared/ui/status-donut-chart/status-donut-chart';
import { CapacityBarChart } from '../shared/ui/capacity-bar-chart/capacity-bar-chart';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StatusDonutChart, CapacityBarChart],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  warehouseStore = inject(WarehouseStore);
  productStore = inject(ProductStore);

  stats = computed(() => [
    { title: 'Total Produits', value: this.productStore.products().length.toLocaleString() },
    { title: 'Total Entrepôts', value: this.warehouseStore.warehouses().length.toString() },
    { title: 'Produits Disponibles', value: this.availableCount().toString() },
    { title: 'Produits Périmés', value: this.expiredCount().toString() },
  ]);

  availableCount = computed(() =>
    this.productStore.products().filter(p => p.status === 'available').length
  );
  reservedCount = computed(() =>
    this.productStore.products().filter(p => p.status === 'reserved').length
  );
  expiredCount = computed(() =>
    this.productStore.products().filter(p => p.status === 'expired').length
  );

  // Format attendu par CapacityBarChart : { name, used, capacity }
  warehousesUsage = computed(() => {
    const products = this.productStore.products();
    return this.warehouseStore.warehouses().map(w => ({
      name: w.name,
      capacity: w.capacity,
      used: products
        .filter(p => p.warehouse.id === w.id)
        .reduce((sum, p) => sum + p.quantity, 0),
    }));
  });

  loading = computed(() => this.warehouseStore.loading() || this.productStore.loading());

  ngOnInit() {
    if (!this.warehouseStore.warehouses().length) this.warehouseStore.fetchAll();
    if (!this.productStore.products().length) this.productStore.fetchAll();
  }
}