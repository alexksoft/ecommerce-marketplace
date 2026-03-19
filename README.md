# E-Commerce Multi-Vendor Marketplace (MVP)

Complete marketplace platform similar to Amazon with seller management, admin approval workflow, and Stripe payments.

## Features

### Customer (USER)
- Browse products
- Product details
- Shopping cart
- Checkout with Stripe
- Order history
- User authentication

### Seller (SELLER)
- Apply to become seller
- Seller dashboard
- Add/edit/delete products
- View orders
- Track revenue
- Product approval workflow

### Admin (ADMIN)
- Approve/reject seller applications
- Approve/reject products
- View all orders
- Manage users
- View marketplace revenue
- Platform analytics

## Tech Stack

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Security (JWT)
- Spring Data JPA
- MySQL 8.0
- Stripe Java SDK
- Maven

### Frontend
- Angular 17
- TypeScript
- RxJS
- Stripe.js
- Bootstrap/Custom CSS

### Infrastructure
- AWS S3 (Frontend hosting)
- AWS CloudFront (CDN)
- AWS Elastic Beanstalk (Backend)
- AWS RDS MySQL (Database)
- AWS Route 53 (DNS)
- AWS Certificate Manager (SSL)

## Project Structure

```
ecommerce-marketplace/
├── backend/
│   ├── src/main/java/com/marketplace/ecommerce/
│   │   ├── entity/          # JPA entities
│   │   ├── repository/      # Data access
│   │   ├── service/         # Business logic
│   │   ├── controller/      # REST APIs
│   │   ├── security/        # JWT & auth
│   │   ├── config/          # Configuration
│   │   └── dto/             # Data transfer objects
│   └── pom.xml
├── frontend/
│   ├── src/app/
│   │   ├── components/      # Angular components
│   │   ├── services/        # API services
│   │   ├── models/          # TypeScript models
│   │   └── interceptors/    # HTTP interceptors
│   └── package.json
└── AWS_DEPLOYMENT.md
```

## Quick Start

### Backend Setup

```bash
cd backend

# Update application.properties with your MySQL credentials
# Update Stripe API key

mvn clean install
mvn spring-boot:run
```

Backend runs on `http://localhost:8080`

### Frontend Setup

```bash
cd frontend

npm install

# Update environment.ts with backend URL and Stripe public key

npm start
```

Frontend runs on `http://localhost:4200`

### Database Setup

```sql
CREATE DATABASE ecommerce_marketplace;
```

Tables are auto-created by Hibernate.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login

### Products
- `GET /api/products/public` - Get all approved products
- `GET /api/products/public/{id}` - Get product details
- `POST /api/products` - Create product (Seller)
- `PUT /api/products/{id}` - Update product (Seller)
- `DELETE /api/products/{id}` - Delete product (Seller)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/{id}` - Get order details

### Seller
- `POST /api/seller/apply` - Apply as seller
- `GET /api/seller/revenue` - Get seller revenue

### Admin
- `GET /api/admin/sellers/pending` - Pending sellers
- `PUT /api/admin/sellers/{id}/approve` - Approve seller
- `PUT /api/admin/sellers/{id}/reject` - Reject seller
- `GET /api/admin/products/pending` - Pending products
- `PUT /api/admin/products/{id}/approve` - Approve product
- `PUT /api/admin/products/{id}/reject` - Reject product
- `GET /api/admin/revenue/total` - Total revenue

### Payment
- `POST /api/payment/create-intent` - Create Stripe payment intent

## User Roles

### USER (Default)
- Browse and purchase products
- Can apply to become seller

### SELLER
- All USER permissions
- Manage own products
- View own orders and revenue

### ADMIN
- Full platform access
- Approve sellers and products
- View all data

## Workflows

### Seller Onboarding
1. User registers as USER
2. User applies via "Become a Seller"
3. Admin reviews application
4. Admin approves → User role changes to SELLER
5. Seller can now add products

### Product Publishing
1. Seller creates product (status: PENDING)
2. Admin reviews product
3. Admin approves → Product visible to customers
4. Customers can purchase

### Order & Commission
1. Customer places order
2. Payment processed via Stripe
3. Order created in database
4. Commission calculated (10% default)
5. Seller revenue = Order amount - Commission

## Stripe Integration

### Setup
1. Create Stripe account
2. Get API keys (test/live)
3. Add to backend: `application.properties`
4. Add public key to frontend: `environment.ts`

### Payment Flow
1. Customer proceeds to checkout
2. Frontend requests payment intent from backend
3. Backend creates Stripe payment intent
4. Frontend collects card details
5. Stripe processes payment
6. Order created on success

## AWS Deployment

See [AWS_DEPLOYMENT.md](AWS_DEPLOYMENT.md) for complete guide.

### Quick Deploy

```bash
# Frontend
cd frontend
npm run build:prod
aws s3 sync dist/ecommerce-frontend/ s3://your-bucket --delete

# Backend
cd backend
mvn clean package
eb deploy
```

## Environment Variables

### Backend (Production)
```
SPRING_DATASOURCE_URL=jdbc:mysql://rds-endpoint:3306/ecommerce
SPRING_DATASOURCE_USERNAME=admin
SPRING_DATASOURCE_PASSWORD=password
JWT_SECRET=your-secret
STRIPE_API_KEY=sk_live_xxx
```

### Frontend (Production)
```typescript
apiUrl: 'https://api.yourdomain.com/api'
stripePublicKey: 'pk_live_xxx'
```

## Testing

### Create Admin User
```sql
INSERT INTO users (name, email, password, role) 
VALUES ('Admin', 'admin@example.com', '$2a$10$...', 'ADMIN');
```

### Test Flow
1. Register as user
2. Login
3. Apply as seller
4. Login as admin
5. Approve seller
6. Login as seller
7. Add product
8. Login as admin
9. Approve product
10. Browse as customer
11. Add to cart
12. Checkout

## Security

- JWT authentication
- BCrypt password hashing
- Role-based access control
- CORS configuration
- SQL injection prevention (JPA)
- XSS protection
- HTTPS in production

## Performance

- Database indexing
- CloudFront caching
- Lazy loading
- Connection pooling
- Optimized queries

## Future Enhancements

- Product reviews and ratings
- Advanced search and filters
- Email notifications
- SMS notifications
- Multiple product images
- Product variants
- Wishlist
- Seller analytics dashboard
- Customer support chat
- Mobile app
- Social media integration

## License

MIT

## Support

For issues and questions, create an issue in the repository.
