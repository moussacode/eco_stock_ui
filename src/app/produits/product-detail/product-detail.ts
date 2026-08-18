import { Component, inject, computed, OnInit, ChangeDetectionStrategy, Input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProductStore } from '../../core/store/product.store';

import { TransferModal } from '../transfer-modal/transfer-modal';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, TransferModal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-detail.html',
  
})
export class ProductDetail implements OnInit {
  private router = inject(Router);

  @Input() id!: string;

  productStore = inject(ProductStore);

  product = computed(() =>
    this.productStore.products().find(p => p.id === Number(this.id))
  );

  showTransferModal = signal(false);
  showSuccessToast = signal(false);

  ngOnInit() {
    if (!this.productStore.products().length) {
      this.productStore.fetchAll();
    }
  }

  openTransfer() {
    this.showTransferModal.set(true);
  }

  onTransferClosed() {
    this.showTransferModal.set(false);
  }

  onTransferred() {
    this.showTransferModal.set(false);
    this.showSuccessToast.set(true);
    setTimeout(() => this.showSuccessToast.set(false), 3000);
  }

  goToEdit() {
    this.router.navigate(['/products', this.id, 'edit']);
  }
}