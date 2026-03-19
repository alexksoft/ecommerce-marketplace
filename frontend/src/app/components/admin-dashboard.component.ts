import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-admin-dashboard',
  template: `
    <div class="container">
      <h2>Admin Dashboard</h2>
      
      <div class="tabs">
        <button (click)="activeTab = 'sellers'" [class.active]="activeTab === 'sellers'">Sellers</button>
        <button (click)="activeTab = 'products'" [class.active]="activeTab === 'products'">Products</button>
        <button (click)="activeTab = 'revenue'" [class.active]="activeTab === 'revenue'">Revenue</button>
      </div>
      
      <div *ngIf="activeTab === 'sellers'">
        <h3>Pending Seller Applications</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Business Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let seller of pendingSellers">
              <td>{{seller.user.name}}</td>
              <td>{{seller.businessName}}</td>
              <td>{{seller.user.email}}</td>
              <td>
                <button (click)="approveSeller(seller.id)">Approve</button>
                <button (click)="rejectSeller(seller.id)">Reject</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div *ngIf="activeTab === 'products'">
        <h3>Pending Products</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Seller</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let product of pendingProducts">
              <td>{{product.name}}</td>
              <td>\${{product.price}}</td>
              <td>{{product.seller?.name}}</td>
              <td>
                <button (click)="approveProduct(product.id)">Approve</button>
                <button (click)="rejectProduct(product.id)">Reject</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div *ngIf="activeTab === 'revenue'">
        <h3>Marketplace Revenue</h3>
        <div class="stat-card">
          <h2>\${{totalRevenue}}</h2>
          <p>Total Commission Earned</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 20px; }
    .tabs { display: flex; gap: 10px; margin: 20px 0; }
    .tabs button { padding: 10px 20px; border: none; background: #f0f0f0; cursor: pointer; }
    .tabs button.active { background: #007bff; color: white; }
    table { width: 100%; border-collapse: collapse; background: white; margin: 20px 0; }
    th, td { padding: 12px; border: 1px solid #ddd; text-align: left; }
    button { padding: 8px 16px; margin: 2px; cursor: pointer; }
    .stat-card { background: white; padding: 40px; text-align: center; border-radius: 8px; }
  `]
})
export class AdminDashboardComponent implements OnInit {
  activeTab = 'sellers';
  pendingSellers: any[] = [];
  pendingProducts: any[] = [];
  totalRevenue = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.http.get<any[]>(`${environment.apiUrl}/admin/sellers/pending`).subscribe(data => this.pendingSellers = data);
    this.http.get<any[]>(`${environment.apiUrl}/admin/products/pending`).subscribe(data => this.pendingProducts = data);
    this.http.get<number>(`${environment.apiUrl}/admin/revenue/total`).subscribe(data => this.totalRevenue = data);
  }

  approveSeller(id: number) {
    this.http.put(`${environment.apiUrl}/admin/sellers/${id}/approve`, {}).subscribe(() => {
      alert('Seller approved!');
      this.loadData();
    });
  }

  rejectSeller(id: number) {
    const reason = prompt('Rejection reason:');
    if (reason) {
      this.http.put(`${environment.apiUrl}/admin/sellers/${id}/reject?reason=${reason}`, {}).subscribe(() => {
        alert('Seller rejected!');
        this.loadData();
      });
    }
  }

  approveProduct(id: number) {
    this.http.put(`${environment.apiUrl}/admin/products/${id}/approve`, {}).subscribe(() => {
      alert('Product approved!');
      this.loadData();
    });
  }

  rejectProduct(id: number) {
    this.http.put(`${environment.apiUrl}/admin/products/${id}/reject`, {}).subscribe(() => {
      alert('Product rejected!');
      this.loadData();
    });
  }
}
