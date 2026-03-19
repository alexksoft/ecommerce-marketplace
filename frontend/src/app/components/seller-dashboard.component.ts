import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/models';

@Component({
  selector: 'app-seller-dashboard',
  template: `
    <div class="container">
      <h2>Seller Dashboard</h2>
      
      <div class="stats">
        <div class="stat-card">
          <h3>Total Products</h3>
          <p>{{products.length}}</p>
        </div>
        <div class="stat-card">
          <h3>Pending Approval</h3>
          <p>{{pendingCount}}</p>
        </div>
      </div>
      
      <button (click)="showAddForm = true">Add New Product</button>
      
      <div *ngIf="showAddForm" class="form-modal">
        <h3>Add Product</h3>
        <form (ngSubmit)="addProduct()">
          <input [(ngModel)]="newProduct.name" name="name" placeholder="Name" required>
          <textarea [(ngModel)]="newProduct.description" name="description" placeholder="Description"></textarea>
          <input type="number" [(ngModel)]="newProduct.price" name="price" placeholder="Price" required>
          <input type="number" [(ngModel)]="newProduct.stock" name="stock" placeholder="Stock" required>
          <input [(ngModel)]="newProduct.category" name="category" placeholder="Category">
          <input [(ngModel)]="newProduct.imageUrl" name="imageUrl" placeholder="Image URL">
          <button type="submit">Add Product</button>
          <button type="button" (click)="showAddForm = false">Cancel</button>
        </form>
      </div>
      
      <h3>My Products</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let product of products">
            <td>{{product.name}}</td>
            <td>\${{product.price}}</td>
            <td>{{product.stock}}</td>
            <td>{{product.status}}</td>
            <td>
              <button (click)="editProduct(product)">Edit</button>
              <button (click)="deleteProduct(product.id!)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .container { padding: 20px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
    .stat-card { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    table { width: 100%; border-collapse: collapse; background: white; }
    th, td { padding: 12px; border: 1px solid #ddd; text-align: left; }
    button { padding: 8px 16px; margin: 5px; cursor: pointer; }
    .form-modal { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; }
    input, textarea { width: 100%; padding: 10px; margin: 5px 0; }
  `]
})
export class SellerDashboardComponent implements OnInit {
  products: Product[] = [];
  pendingCount = 0;
  showAddForm = false;
  newProduct: Product = { name: '', description: '', price: 0, stock: 0, category: '', imageUrl: '' };

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    // This would call seller-specific endpoint
    this.productService.getAllProducts().subscribe(data => {
      this.products = data;
      this.pendingCount = data.filter(p => p.status === 'PENDING').length;
    });
  }

  addProduct() {
    this.productService.createProduct(this.newProduct).subscribe({
      next: () => {
        this.loadProducts();
        this.showAddForm = false;
        this.newProduct = { name: '', description: '', price: 0, stock: 0, category: '', imageUrl: '' };
        alert('Product added! Waiting for admin approval.');
      },
      error: (err) => alert('Error: ' + err.error.error)
    });
  }

  editProduct(product: Product) {
    // Edit functionality
  }

  deleteProduct(id: number) {
    if (confirm('Delete this product?')) {
      this.productService.deleteProduct(id).subscribe(() => this.loadProducts());
    }
  }
}
