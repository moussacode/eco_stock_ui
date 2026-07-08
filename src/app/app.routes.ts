import { Routes } from '@angular/router';
import { AuthForm } from './core/auth/auth-form/auth-form';
import { SidebarComponent } from './layout/sidebar/sidebar';
import { MainLayout } from './layout/main-layout/main-layout';

import { ListeProducts } from './liste-products/liste-products';
import { ListeWarehouse } from './liste-warehouse/liste-warehouse';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
    {path: 'auth', component:AuthForm},
     {
    path: '',
    component: MainLayout,
    children: [
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'warehouses',
        component: ListeWarehouse
      },
      {
        path: 'products',
        component: ListeProducts
      }
    ]
  }

];
