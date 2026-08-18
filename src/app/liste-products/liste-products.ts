import { Component, inject, signal } from '@angular/core';
import {LucideEye,LucidePencil ,LucideTrash} from '@lucide/angular';
import { ProductStore } from '../core/store/product.store';
import { Router, RouterLink } from '@angular/router';
import { createPagination } from '../shared/utils/pagination.util';
import { Product } from '../core/models/product.model';

@Component({
  selector: 'app-liste-products',
  imports: [LucideEye,LucidePencil,LucideTrash,RouterLink],
  templateUrl: './liste-products.html',
  styleUrl: './liste-products.css',
})
export class ListeProducts {

productStore = inject(ProductStore);
products = this.productStore.products; // signal réactif, directement depuis le store

 // État pour la modale de confirmation de suppression
  productToDelete = signal<Product | null>(null);
  deleteError = signal<string | null>(null);
  deleting = signal(false);

pagination = createPagination(this.productStore.products, 2);



  ngOnInit() {
    this.productStore.fetchAll();
  }


  askDelete(product: Product) {
      this.deleteError.set(null);
      this.productToDelete.set(product);
    }
  
    cancelDelete() {
      this.productToDelete.set(null);
    }
  
    confirmDelete() {
      const product = this.productToDelete();
      if (!product) return;
  
      this.deleting.set(true);
      this.productStore.delete(product.id).subscribe({
        next: () => {
          this.deleting.set(false);
          this.productToDelete.set(null);
        },
        error: (err: Error) => {
          this.deleting.set(false);
          this.deleteError.set(err.message);
        },
      });
    }
}
