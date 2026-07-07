import { Routes } from '@angular/router';
import { AuthForm } from './core/auth/auth-form/auth-form';
import { SidebarComponent } from './layout/sidebar/sidebar';

export const routes: Routes = [
    {path: 'auth', component:AuthForm},
    {path:'dashboard', component:SidebarComponent},
];
