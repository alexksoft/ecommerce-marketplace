# E-Commerce Marketplace - Phase 2

## New Features Added

### Seller Application Workflow
- Users can apply to become sellers
- Seller applications require admin approval
- Seller profile with business details
- Automatic role upgrade to SELLER upon approval

### Admin Panel
- Approve/reject seller applications
- Approve/reject products before going live
- View all products (pending, approved, rejected)
- View marketplace revenue

### Product Image Upload
- Upload product images
- Store images locally
- Serve images via static resource handler
- Support for multiple images per product

### Commission Management
- Automatic commission calculation (10% default)
- Commission tracked per order
- Seller revenue calculation
- Marketplace total revenue tracking

## New API Endpoints

### Seller Endpoints
```
POST /api/seller/apply              - Apply as seller
GET  /api/seller/revenue            - Get seller revenue
```

### Admin Endpoints
```
GET  /api/admin/sellers/pending     - Get pending seller applications
PUT  /api/admin/sellers/{id}/approve - Approve seller
PUT  /api/admin/sellers/{id}/reject  - Reject seller

GET  /api/admin/products/pending    - Get pending products
PUT  /api/admin/products/{id}/approve - Approve product
PUT  /api/admin/products/{id}/reject  - Reject product
GET  /api/admin/products/all        - Get all products

GET  /api/admin/revenue/total       - Get total marketplace revenue
```

### File Upload
```
POST /api/upload/image              - Upload product image
```

## New Database Tables

### sellers
- id, user_id, business_name, business_address, tax_id, bank_account, status, rejection_reason, applied_at, approved_at

### commissions
- id, order_id, seller_id, order_amount, commission_rate, commission_amount, seller_amount, created_at

### product_images
- id, product_id, image_url, is_primary

## Workflow

### Seller Application Flow
1. User registers as USER
2. User applies to become seller via `/api/seller/apply`
3. Admin reviews application via `/api/admin/sellers/pending`
4. Admin approves/rejects via `/api/admin/sellers/{id}/approve`
5. Upon approval, user role changes to SELLER

### Product Approval Flow
1. Seller creates product (status: PENDING)
2. Admin reviews via `/api/admin/products/pending`
3. Admin approves/rejects product
4. Only APPROVED products visible to customers

### Commission Calculation
- Automatically calculated when order is created
- 10% commission rate (configurable)
- Commission = Order Amount × 0.10
- Seller Amount = Order Amount - Commission

## Testing

### Apply as Seller
```bash
curl -X POST http://localhost:8080/api/seller/apply \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "businessName":"My Store",
    "businessAddress":"123 Business St",
    "taxId":"TAX123",
    "bankAccount":"BANK123"
  }'
```

### Upload Image
```bash
curl -X POST http://localhost:8080/api/upload/image \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@product.jpg"
```

### Approve Seller (Admin)
```bash
curl -X PUT http://localhost:8080/api/admin/sellers/1/approve \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

### Approve Product (Admin)
```bash
curl -X PUT http://localhost:8080/api/admin/products/1/approve \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

## Next Phase
Phase 3 will include:
- Angular frontend
- Shopping cart
- Checkout flow
- Stripe payment integration
