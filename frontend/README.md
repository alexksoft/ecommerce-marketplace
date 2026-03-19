# E-Commerce Marketplace - Phase 3 Frontend

## Completed Features

### Angular Frontend
- Product listing page
- Product detail page
- Shopping cart
- Checkout process
- User authentication (login)
- Stripe payment integration (basic)

### Components
- **ProductListComponent** - Display all products in grid
- **ProductDetailComponent** - Show product details
- **CartComponent** - Shopping cart with quantity management
- **CheckoutComponent** - Checkout with Stripe payment
- **LoginComponent** - User login

### Services
- **AuthService** - Authentication and JWT management
- **ProductService** - Product API calls
- **CartService** - Cart state management (localStorage)
- **OrderService** - Order creation
- **StripeService** - Stripe payment integration

### Features
- JWT token auto-injection via HTTP interceptor
- Cart persists in localStorage
- Responsive design
- Real-time cart count in navbar

## Setup

### Install Dependencies
```bash
cd frontend
npm install
```

### Configure Environment
Update `src/environments/environment.ts`:
- Set `apiUrl` to your backend URL
- Set `stripePublicKey` to your Stripe public key

### Run Development Server
```bash
npm start
```

Application runs on `http://localhost:4200`

## Usage Flow

### Customer Journey
1. Browse products on home page
2. Click product to view details
3. Add to cart
4. View cart and update quantities
5. Proceed to checkout
6. Enter shipping address
7. Complete payment (Stripe)
8. Order created

### Cart Features
- Add products with quantity
- Update quantity
- Remove items
- Persist across sessions (localStorage)
- Real-time total calculation

### Checkout Process
1. Review cart items
2. Enter shipping address
3. Payment with Stripe
4. Order submission to backend
5. Cart cleared on success

## API Integration

All API calls use the HTTP interceptor to automatically add JWT token:
```typescript
Authorization: Bearer <token>
```

### Endpoints Used
- `POST /api/auth/login` - User login
- `GET /api/products/public` - Get all products
- `GET /api/products/public/{id}` - Get product details
- `POST /api/orders` - Create order

## Stripe Integration

### Setup
1. Get Stripe API keys from https://stripe.com
2. Add public key to `environment.ts`
3. Backend needs secret key for payment processing

### Payment Flow
1. Load Stripe.js
2. Create payment intent (backend)
3. Collect card details
4. Confirm payment
5. Create order on success

## Build for Production

```bash
npm run build:prod
```

Output in `dist/ecommerce-frontend/`

## Deployment to AWS S3

```bash
# Build
npm run build:prod

# Upload to S3
aws s3 sync dist/ecommerce-frontend/ s3://your-bucket-name --delete

# Configure CloudFront
# Point CloudFront distribution to S3 bucket
```

## Next Steps

### Phase 4 - Complete Features
- Seller dashboard
- Admin panel
- Product image upload UI
- Order tracking
- User profile management
- Payment confirmation page
- Email notifications

### Enhancements
- Product search and filters
- Product categories
- Reviews and ratings
- Wishlist
- Order history with details
- Multiple payment methods
