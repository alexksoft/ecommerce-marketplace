import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/models';

@Component({
  selector: 'app-product-detail',
  template: `
    <div class="container" *ngIf="product">
      <div class="product-detail">
        <img [src]="product.imageUrl || 'assets/placeholder.jpg'" [alt]="product.name">
        <div class="details">
          <h1>{{product.name}}</h1>
          <p class="price">\${{product.price}}</p>
          <p>{{product.description}}</p>
          <p>Stock: {{product.stock}}</p>
          <p>Category: {{product.category}}</p>
          <div>
            <label>Quantity:</label>
            <input type="number" [(ngModel)]="quantity" min="1" [max]="product.stock">
          </div>
          <button (click)="addToCart()">Add to Cart</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 20px; }
    .product-detail { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
    .product-detail img { width: 100%; }
    .price { font-size: 32px; font-weight: bold; color: #28a745; }
    button { padding: 15px 30px; background: #007bff; color: white; border: none; cursor: pointer; }
  `]
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(id).subscribe(data => this.product = data);
  }

  addToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product, this.quantity);
      alert('Added to cart!');
    }
  }
}
