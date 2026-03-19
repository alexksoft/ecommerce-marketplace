import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  template: `
    <nav>
      <div class="nav-container">
        <h1 routerLink="/">E-Commerce</h1>
        <div class="nav-links">
          <a routerLink="/">Products</a>
          <a routerLink="/cart">Cart ({{cartCount}})</a>
          <a *ngIf="isLoggedIn && userRole === 'SELLER'" routerLink="/seller/dashboard">Seller Dashboard</a>
          <a *ngIf="isLoggedIn && userRole === 'ADMIN'" routerLink="/admin/dashboard">Admin Dashboard</a>
          <a *ngIf="isLoggedIn && userRole === 'USER'" routerLink="/seller/apply">Become a Seller</a>
          <a *ngIf="!isLoggedIn" routerLink="/login">Login</a>
          <span *ngIf="isLoggedIn">{{userName}}</span>
          <button *ngIf="isLoggedIn" (click)="logout()">Logout</button>
        </div>
      </div>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [`
    nav { background: #333; color: white; padding: 15px 0; }
    .nav-container { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; padding: 0 20px; }
    h1 { margin: 0; cursor: pointer; }
    .nav-links { display: flex; gap: 20px; align-items: center; }
    a { color: white; text-decoration: none; }
    button { padding: 8px 16px; background: #dc3545; color: white; border: none; cursor: pointer; }
  `]
})
export class AppComponent {
  isLoggedIn = false;
  userName = '';
  userRole = '';
  cartCount = 0;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router
  ) {
    this.authService.currentUser$.subscribe(user => {
      this.isLoggedIn = !!user;
      this.userName = user?.name || '';
      this.userRole = user?.role || '';
    });

    this.cartService.cart$.subscribe(items => {
      this.cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
