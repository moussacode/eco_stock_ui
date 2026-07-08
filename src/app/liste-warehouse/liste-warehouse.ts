import { Component, inject } from '@angular/core';
import {LucideEye,LucidePencil ,LucideTrash,LucideMapPin} from '@lucide/angular';
import { WarehouseStore } from '../core/store/warehouse.store';
@Component({
  selector: 'app-liste-warehouse',
   imports: [LucideEye,LucidePencil,LucideTrash,LucideMapPin],
  templateUrl: './liste-warehouse.html',
  styleUrl: './liste-warehouse.css',
})
export class ListeWarehouse {
   
  warehouseStore = inject(WarehouseStore);
  warehouses = this.warehouseStore.warehouses; // signal réactif, directement depuis le store
  pages = [1,2,3];


ngOnInit() {
    this.warehouseStore.fetchAll();
  }
}
