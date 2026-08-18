import { Routes } from '@angular/router';
import { AuthForm } from './core/auth/auth-form/auth-form';
import { SidebarComponent } from './layout/sidebar/sidebar';
import { MainLayout } from './layout/main-layout/main-layout';

import { ListeProducts } from './liste-products/liste-products';
import { ListeWarehouse } from './liste-warehouse/liste-warehouse';
import { Dashboard } from './dashboard/dashboard';
import { ProductDetail } from './produits/product-detail/product-detail';
import { authGuard } from './core/auth/auth.guard';
import { ProductForm } from './produits/product-form/product-form';
import { WarehouseForm } from './warehouses/warehouse-form/warehouse-form';
import { WarehouseDetail } from './warehouses/warehouse-detail/warehouse-detail';

export const routes: Routes = [
    {path: 'auth', component:AuthForm},
     {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'warehouses',
        component: ListeWarehouse
      },
       { path: 'warehouses/new', component: WarehouseForm
        
        },
    { path: 'warehouses/:id/edit', component: WarehouseForm },
      {
        path: 'products/create',
        component: ProductForm
      },
      { path: 'products/:id', component: ProductDetail },
       { path: 'warehouses/:id', component: WarehouseDetail },
      {
        path: 'products',
        component: ListeProducts
      },
      
      {
        path: 'products/:id/edit',
        component: ProductForm
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }

];
