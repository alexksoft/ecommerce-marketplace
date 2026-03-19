import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { StripeService } from '../../services/stripe.service';
import { Order, OrderItem } from '../../models/models';

@Component({
  selector: 'app-checkout',
  template: `
    <div class="container">
      <h2>Checkout</h2>
      <div class="checkout-form">
        <h3>Shipping Address</h3>
        <textarea [(ngModel)]="shippingAddress" rows="4" placeholder="Enter shipping address"></textarea>
        
        <h3>Order Summary</h3>
        <div *ngFor="let item of cartItems">
          <p>{{item.product.name}} x {{item.quantity}} = \${{item.product.price * item.quantity}}</p>
        </div>
        <h3>Total: \${{total}}</h3>
        
        <h3>Payment</h3>
        <div id="card-element"></div>
        
        <button (click)="placeOrder()" [disabled]="processing">
          {{processing ? 'Processing...' : 'Place Order'}}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 20px; max-width: 600px; margin: 0 auto; }
    textarea { width: 100%; padding: 10px; margin: 10px 0; }
    button { width: 100%; padding: 15px; background: #28a745; color: white; border: none; cursor: pointer; margin-top: 20px; }
    button:disabled { background: #ccc; }
  `]
})
export class CheckoutComponent implements OnInit {
  shippingAddress = '';
  cartItems: any[] = [];
  total = 0;
  processing = false;

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private stripeService: StripeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cartItems = this.cartService.getItems();
    this.total = this.cartService.getTotal();
  }

  async placeOrder() {
    if (!this.shippingAddress) {
      alert('Please enter shipping address');
      return;
    }

    this.processing = true;

    const order: Order = {
      totalAmount: this.total,
      status: 'PENDING',
      shippingAddress: this.shippingAddress,
      items: this.cartItems.map(item => ({
        product: item.product,
        quantity: item.quantity,
        price: item.product.price
      }))
    };

    this.orderService.createOrder(order).subscribe({
      next: (result) => {
        this.cartService.clearCart();
        alert('Order placed successfully!');
        this.router.navigate(['/orders']);
      },
      error: (err) => {
        alert('Order failed: ' + err.error.error);
        this.processing = false;
      }
    });
  }
}
