import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

import { LucideLogOut,LucideLayoutDashboard,LucideWarehouse,LucidePackage } from '@lucide/angular';
import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  label: string;
  route: string;
  icon: any; 
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideLogOut],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sidebar.html',
})
export class SidebarComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  navItems: NavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: LucideLayoutDashboard },
    { label: 'Entrepôts', route: '/warehouses', icon: LucideWarehouse },
    { label: 'Produits', route: '/products', icon: LucidePackage },
  ];

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/auth']);
  }
}