import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/models';

@Component({
  selector: 'app-product-list',
  template: `
    <div class="container">
      <h2>Products</h2>
      <div class="product-grid">
        <div *ngFor="let product of products" class="product-card">
          <img [src]="product.imageUrl || 'assets/placeholder.jpg'" [alt]="product.name">
          <h3>{{product.name}}</h3>
          <p>{{product.description}}</p>
          <p class="price">\${{product.price}}</p>
          <button (click)="viewProduct(product.id!)">View Details</button>
          <button (click)="addToCart(product)">Add to Cart</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 20px; }
    .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
    .product-card { border: 1px solid #ddd; padding: 15px; border-radius: 8px; }
    .product-card img { width: 100%; height: 200px; object-fit: cover; }
    .price { font-size: 24px; font-weight: bold; color: #28a745; }
    button { margin: 5px; padding: 10px 20px; cursor: pointer; }
  `]
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.productService.getAllProducts().subscribe(data => this.products = data);
  }

  viewProduct(id: number) {
    this.router.navigate(['/products', id]);
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product, 1);
    alert('Added to cart!');
  }
}
