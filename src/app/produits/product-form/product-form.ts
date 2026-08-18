import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductStore } from '../../core/store/product.store';
import { WarehouseStore } from '../../core/store/warehouse.store';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productStore = inject(ProductStore);
  warehouseStore = inject(WarehouseStore);

  warehouses = this.warehouseStore.warehouses;

  productForm!: FormGroup;
  isEditMode = false;
  productId!: number;

  // États d'erreur/chargement pour le template
  loading = signal(false);
  submitError = signal<string | null>(null);
  loadError = signal<string | null>(null);

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      quantity: ['', [Validators.required, Validators.min(1)]],
      expiration_date: ['', Validators.required],
      warehouse_id: [null, Validators.required], 
      status: ['available', Validators.required], // ← manquait, cause du crash avec le template
    });

    if (!this.warehouseStore.warehouses().length) {
      this.warehouseStore.fetchAll();
    }

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productId = Number(id);
      this.isEditMode = true;
      this.loadProduct();
    }
  }

  loadProduct() {
    this.loading.set(true);
    this.loadError.set(null);

    this.productStore.getById(this.productId).subscribe({
      next: (product) => {
        this.productForm.patchValue({
          name: product.name,
          quantity: product.quantity,
          expiration_date: product.expiration_date,
          warehouse_id: product.warehouse.id,
          status: product.status,
        });
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.loadError.set(err.message);
        this.loading.set(false);
      },
    });
  }

  submit() {
    this.submitError.set(null);

    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched(); // affiche les erreurs de validation dans le template
      this.submitError.set('Veuillez corriger les champs invalides.');
      return;
    }

    this.loading.set(true);
    const product = this.productForm.value;

    const request$ = this.isEditMode
      ? this.productStore.update(this.productId, product)
      : this.productStore.create(product);

    request$.subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/products']);
      },
      error: (err: Error) => {
        this.loading.set(false);
        this.submitError.set(err.message);
      },
    });
  }
}