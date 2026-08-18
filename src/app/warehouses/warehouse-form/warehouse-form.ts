import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { WarehouseStore } from '../../core/store/warehouse.store';


@Component({
  selector: 'app-warehouse-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './warehouse-form.html',
})
export class WarehouseForm implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private warehouseStore = inject(WarehouseStore);

  warehouseForm!: FormGroup;
  isEditMode = false;
  warehouseId!: number;

  loading = signal(false);
  submitError = signal<string | null>(null);
  loadError = signal<string | null>(null);

  ngOnInit(): void {
    this.warehouseForm = this.fb.group({
      name: ['', Validators.required],
      location: ['', Validators.required],
      capacity: ['', [Validators.required, Validators.min(1)]],
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.warehouseId = Number(id);
      this.isEditMode = true;
      this.loadWarehouse();
    }
  }

  loadWarehouse() {
    this.loading.set(true);
    this.warehouseStore.getById(this.warehouseId).subscribe({
      next: (warehouse) => {
        this.warehouseForm.patchValue({
          name: warehouse.name,
          location: warehouse.location,
          capacity: warehouse.capacity,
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

    if (this.warehouseForm.invalid) {
      this.warehouseForm.markAllAsTouched();
      this.submitError.set('Veuillez corriger les champs invalides.');
      return;
    }

    this.loading.set(true);
    const payload = {
      ...this.warehouseForm.value,
      capacity: Number(this.warehouseForm.value.capacity),
    };

    const request$ = this.isEditMode
      ? this.warehouseStore.update(this.warehouseId, payload)
      : this.warehouseStore.create(payload);

    request$.subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/warehouses']);
      },
      error: (err: Error) => {
        this.loading.set(false);
        this.submitError.set(err.message);
      },
    });
  }
}