import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-seller-apply',
  template: `
    <div class="container">
      <h2>Apply to Become a Seller</h2>
      <form (ngSubmit)="apply()">
        <div class="form-group">
          <label>Business Name</label>
          <input [(ngModel)]="application.businessName" name="businessName" required>
        </div>
        <div class="form-group">
          <label>Business Address</label>
          <textarea [(ngModel)]="application.businessAddress" name="businessAddress" required></textarea>
        </div>
        <div class="form-group">
          <label>Tax ID</label>
          <input [(ngModel)]="application.taxId" name="taxId">
        </div>
        <div class="form-group">
          <label>Bank Account</label>
          <input [(ngModel)]="application.bankAccount" name="bankAccount">
        </div>
        <button type="submit">Submit Application</button>
      </form>
    </div>
  `,
  styles: [`
    .container { max-width: 600px; margin: 40px auto; padding: 20px; background: white; border-radius: 8px; }
    .form-group { margin: 15px 0; }
    label { display: block; margin-bottom: 5px; font-weight: bold; }
    input, textarea { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; }
    button { width: 100%; padding: 12px; background: #28a745; color: white; border: none; cursor: pointer; }
  `]
})
export class SellerApplyComponent {
  application = {
    businessName: '',
    businessAddress: '',
    taxId: '',
    bankAccount: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  apply() {
    this.http.post(`${environment.apiUrl}/seller/apply`, this.application).subscribe({
      next: () => {
        alert('Application submitted! Wait for admin approval.');
        this.router.navigate(['/']);
      },
      error: (err) => alert('Error: ' + err.error.error)
    });
  }
}
