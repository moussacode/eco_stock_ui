import { Component, inject } from '@angular/core';
import {LucideEye,LucidePencil ,LucideTrash} from '@lucide/angular';
import { ProductStore } from '../core/store/product.store';

@Component({
  selector: 'app-liste-products',
  imports: [LucideEye,LucidePencil,LucideTrash],
  templateUrl: './liste-products.html',
  styleUrl: './liste-products.css',
})
export class ListeProducts {

productStore = inject(ProductStore);
products = this.productStore.products; // signal réactif, directement depuis le store

pages = [1, 2, 3];

  ngOnInit() {
    this.productStore.fetchAll();
  }
}
