# Postman Testing Guide

## Import Collection

1. Open Postman
2. Click **Import**
3. Select `Ecommerce_Marketplace_API.postman_collection.json`
4. Collection will be imported with all endpoints

## Environment Variables

The collection uses two variables:
- `baseUrl`: http://localhost:8080/api (default)
- `token`: Auto-populated after login

## Testing Flow

### 1. User Registration & Authentication

**Step 1: Register User**
- Request: `Authentication > Register User`
- Creates new user account
- Token auto-saved to collection variable

**Step 2: Login**
- Request: `Authentication > Login`
- Use registered credentials
- Token auto-saved for subsequent requests

### 2. Product Management

**Step 3: Create Product**
- Request: `Products > Create Product`
- Requires authentication
- Product status will be PENDING

**Step 4: View Products**
- Request: `Products > Get All Products (Public)`
- No authentication required
- Only shows APPROVED products

**Step 5: Update Product**
- Request: `Products > Update Product`
- Change product ID in URL
- Only product owner can update

**Step 6: Delete Product**
- Request: `Products > Delete Product`
- Only product owner can delete

### 3. Seller Application

**Step 7: Apply as Seller**
- Request: `Seller > Apply as Seller`
- User must be logged in
- Application goes to PENDING status

### 4. Admin Operations

**Step 8: Create Admin User**
First, create admin user in database:
```sql
INSERT INTO users (name, email, password, role, created_at) 
VALUES ('Admin', 'admin@example.com', '$2a$10$YourBCryptHashHere', 'ADMIN', NOW());
```

Or register normally and update role:
```sql
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

**Step 9: Login as Admin**
- Request: `Authentication > Login`
- Use admin credentials
- Token will have ADMIN role

**Step 10: Approve Seller**
- Request: `Admin > Get Pending Sellers`
- Note the seller ID
- Request: `Admin > Approve Seller`
- Update ID in URL

**Step 11: Approve Product**
- Request: `Admin > Get Pending Products`
- Note the product ID
- Request: `Admin > Approve Product`
- Update ID in URL

### 5. Order Creation

**Step 12: Create Order**
- Request: `Orders > Create Order`
- Ensure product ID exists and is approved
- Order will calculate commission automatically

**Step 13: View Orders**
- Request: `Orders > Get My Orders`
- Shows all orders for logged-in user

### 6. Payment Integration

**Step 14: Create Payment Intent**
- Request: `Payment > Create Payment Intent`
- Returns Stripe client secret
- Use in frontend for payment

### 7. File Upload

**Step 15: Upload Image**
- Request: `File Upload > Upload Image`
- Select image file
- Returns image URL

## Testing Scenarios

### Scenario 1: Complete User Journey
1. Register user
2. Login
3. Browse products (public)
4. Create order
5. View order history

### Scenario 2: Seller Journey
1. Register user
2. Login
3. Apply as seller
4. Admin approves seller
5. Login again (role updated)
6. Create product
7. Admin approves product
8. Product visible to customers

### Scenario 3: Admin Journey
1. Login as admin
2. View pending sellers
3. Approve/reject sellers
4. View pending products
5. Approve/reject products
6. View total revenue

## Expected Responses

### Success Responses

**Register/Login:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "email": "john@example.com",
  "name": "John Doe",
  "role": "USER"
}
```

**Create Product:**
```json
{
  "id": 1,
  "name": "Laptop",
  "description": "High performance laptop",
  "price": 999.99,
  "stock": 10,
  "category": "Electronics",
  "status": "PENDING"
}
```

**Create Order:**
```json
{
  "id": 1,
  "totalAmount": 1999.98,
  "status": "PENDING",
  "shippingAddress": "123 Main St",
  "items": [...]
}
```

### Error Responses

**401 Unauthorized:**
```json
{
  "error": "Invalid credentials"
}
```

**400 Bad Request:**
```json
{
  "error": "Email already exists"
}
```

**403 Forbidden:**
```json
{
  "error": "Unauthorized"
}
```

## Tips

1. **Auto Token Management**: Token is automatically saved after login
2. **Update IDs**: Change product/order IDs in URLs as needed
3. **Check Status**: Verify product status before testing
4. **Admin Access**: Create admin user in database first
5. **File Upload**: Use actual image file for upload test

## Troubleshooting

**Token Not Working:**
- Re-login to refresh token
- Check token expiration (24 hours)

**404 Not Found:**
- Verify backend is running on port 8080
- Check endpoint URLs

**403 Forbidden:**
- Verify user has correct role
- Check if seller/admin approval is needed

**Product Not Visible:**
- Check product status (must be APPROVED)
- Verify using public endpoint

## Quick Test Commands

### Create Admin User (MySQL)
```sql
-- First register normally, then:
UPDATE users SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

### Check Database
```sql
-- View all users
SELECT id, name, email, role FROM users;

-- View all products
SELECT id, name, price, status, seller_id FROM products;

-- View all orders
SELECT id, user_id, total_amount, status FROM orders;

-- View commissions
SELECT * FROM commissions;
```

## Collection Features

- ✅ Auto token management
- ✅ Environment variables
- ✅ All CRUD operations
- ✅ Role-based endpoints
- ✅ File upload support
- ✅ Payment integration
- ✅ Admin operations

## Next Steps

After testing with Postman:
1. Test with Angular frontend
2. Verify Stripe integration
3. Test complete user flows
4. Deploy to AWS
