# E-Commerce Marketplace - Phase 1 Backend

## Completed Features

### Authentication
- User registration with JWT
- Login with JWT token
- Password encryption with BCrypt
- Role-based access (USER, SELLER, ADMIN)

### Product Management
- Create products (requires authentication)
- Update products (seller only)
- Delete products (seller only)
- Get all approved products (public)
- Get product by ID (public)
- Get seller's products

### Order Management
- Create order with order items
- Get user orders
- Get order by ID
- Automatic stock management

## API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
```

### Products
```
GET  /api/products/public          - Get all approved products
GET  /api/products/public/{id}     - Get product by ID
POST /api/products                 - Create product (Auth required)
PUT  /api/products/{id}            - Update product (Auth required)
DELETE /api/products/{id}          - Delete product (Auth required)
GET  /api/products/seller/my-products - Get seller products (Auth required)
```

### Orders
```
POST /api/orders                   - Create order (Auth required)
GET  /api/orders                   - Get user orders (Auth required)
GET  /api/orders/{id}              - Get order by ID (Auth required)
```

## Database Schema

### users
- id, name, email, password, role, phone, address, created_at

### products
- id, name, description, price, stock, category, image_url, seller_id, status, created_at

### orders
- id, user_id, total_amount, status, shipping_address, payment_id, created_at

### order_items
- id, order_id, product_id, quantity, price

## Setup

1. Update database credentials in `application.properties`
2. Build: `mvn clean install`
3. Run: `mvn spring-boot:run`
4. API runs on: `http://localhost:8080`

## Testing

### Register User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123","phone":"1234567890","address":"123 Main St"}'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Create Product
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Product 1","description":"Description","price":99.99,"stock":10,"category":"Electronics"}'
```

## Next Phase
Phase 2 will include:
- Seller application and approval workflow
- Admin panel for product approval
- Product image upload
- Commission management
