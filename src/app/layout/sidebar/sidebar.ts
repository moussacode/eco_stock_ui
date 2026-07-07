import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth/auth.service';
import { LucideLogOut } from '@lucide/angular';

interface NavItem {
  label: string;
  route: string;
  icon: string; // path SVG ou nom d'icône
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
    { label: 'Dashboard', route: '/dashboard', icon: 'layout-dashboard' },
    { label: 'Entrepôts', route: '/warehouses', icon: 'building-warehouse' },
    { label: 'Produits', route: '/products', icon: 'package' },
  ];

  logout(): void {
    // this.auth.logout();
    this.router.navigate(['/login']);
  }
}