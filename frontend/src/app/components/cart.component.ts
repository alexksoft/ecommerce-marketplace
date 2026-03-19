import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/models';

@Component({
  selector: 'app-cart',
  template: `
    <div class="container">
      <h2>Shopping Cart</h2>
      <div *ngIf="items.length === 0">Your cart is empty</div>
      <div *ngIf="items.length > 0">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of items">
              <td>{{item.product.name}}</td>
              <td>\${{item.product.price}}</td>
              <td>
                <input type="number" [value]="item.quantity" 
                       (change)="updateQuantity(item.product.id!, $event)" min="1">
              </td>
              <td>\${{item.product.price * item.quantity}}</td>
              <td><button (click)="remove(item.product.id!)">Remove</button></td>
            </tr>
          </tbody>
        </table>
        <div class="total">
          <h3>Total: \${{total}}</h3>
          <button (click)="checkout()">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 20px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px; border: 1px solid #ddd; text-align: left; }
    .total { margin-top: 20px; text-align: right; }
    button { padding: 10px 20px; background: #007bff; color: white; border: none; cursor: pointer; }
  `]
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  total = 0;

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit() {
    this.cartService.cart$.subscribe(items => {
      this.items = items;
      this.total = this.cartService.getTotal();
    });
  }

  updateQuantity(productId: number, event: any) {
    this.cartService.updateQuantity(productId, Number(event.target.value));
  }

  remove(productId: number) {
    this.cartService.removeFromCart(productId);
  }

  checkout() {
    this.router.navigate(['/checkout']);
  }
}
