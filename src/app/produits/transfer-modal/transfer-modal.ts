import { Component, inject, input, output, signal, computed } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductStore } from '../../core/store/product.store';
import { WarehouseStore } from '../../core/store/warehouse.store';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-transfer-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './transfer-modal.html',
})
export class TransferModal {
  private fb = inject(FormBuilder);
  private productStore = inject(ProductStore);
  warehouseStore = inject(WarehouseStore);

  // Le produit à transférer, passé par le parent
  product = input.required<Product>();

  // Événements vers le parent
  closed = output<void>();
  transferred = output<void>();

  transferring = signal(false);
  errorMessage = signal<string | null>(null);

  // Liste des entrepôts, en excluant celui où le produit se trouve déjà
  availableWarehouses = computed(() =>
    this.warehouseStore.warehouses().filter(w => w.id !== this.product().warehouse.id)
  );

  form = this.fb.group({
    warehouse_id: [null as number | null, Validators.required],
  });

  isExpired = computed(() => this.product().status === 'expired');

  close() {
    this.closed.emit();
  }

  confirm() {
    this.errorMessage.set(null);

    if (this.isExpired()) {
      this.errorMessage.set('Ce produit est périmé. Transfert impossible.');
      return;
    }

    if (this.form.invalid) {
      this.errorMessage.set("Le champ 'warehouse' est obligatoire.");
      return;
    }

    const warehouseId = this.form.value.warehouse_id!;
    this.transferring.set(true);

    this.productStore.move(this.product().id, warehouseId).subscribe({
      next: () => {
        this.transferring.set(false);
        this.transferred.emit();
      },
      error: (err: Error) => {
        this.transferring.set(false);
        this.errorMessage.set(err.message);
      },
    });
  }
}