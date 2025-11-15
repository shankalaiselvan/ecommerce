# Setup Guide

## Step-by-Step Installation

### 1. Prerequisites Check

Ensure you have the following installed:
- Node.js v18+ (`node --version`)
- npm v9+ (`npm --version`)
- Docker Desktop (for MongoDB)

### 2. Clone and Install

```bash
# Navigate to project directory
cd ecommerce

# Install root dependencies
npm install

# Install all microservices dependencies
npm run install:all
```

This will install dependencies for all 5 microservices.

### 3. Start MongoDB Databases

#### Option A: Using Docker (Recommended)

```bash
# Start all MongoDB instances
npm run docker:up

# Or directly with docker-compose
docker-compose up -d
```

This will start 5 MongoDB instances:
- mongo-users (port 27017)
- mongo-address (port 27018)
- mongo-products (port 27019)
- mongo-cart (port 27020)
- mongo-orders (port 27021)

#### Option B: Manual MongoDB Setup

If you prefer manual setup, start 5 MongoDB instances on ports 27017-27021.

### 4. Start All Services

#### Option A: Start All at Once

```bash
# Using npm script
npm run start:all

# Or using the shell script (Linux/Mac)
chmod +x start-all.sh
./start-all.sh

# Or using batch file (Windows)
start-all.bat
```

#### Option B: Start Services Individually

Open 5 separate terminal windows:

**Terminal 1 - Users Service:**
```bash
npm run start:users
```

**Terminal 2 - Address Service:**
```bash
npm run start:address
```

**Terminal 3 - Products Service:**
```bash
npm run start:products
```

**Terminal 4 - Cart Service:**
```bash
npm run start:cart
```

**Terminal 5 - Orders Service:**
```bash
npm run start:orders
```

### 5. Verify Services

Check if all services are running:

```bash
# Users Service
curl http://localhost:3001/users

# Address Service
curl http://localhost:3002/address/user/test

# Products Service
curl http://localhost:3003/products

# Cart Service
curl http://localhost:3004/cart/test

# Orders Service
curl http://localhost:3005/orders
```

## Testing the Complete Flow

### 1. Create a User

```bash
curl -X POST http://localhost:3001/users/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "countryCode": "+1",
    "mobileNumber": "9876543210",
    "password": "password123"
  }'
```

Save the returned `userId` and `token`.

### 2. Create an Address

```bash
curl -X POST http://localhost:3002/address \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "YOUR_USER_ID",
    "doorNo": "123",
    "street": "Test Street",
    "city": "Test City",
    "district": "Test District",
    "postalCode": "12345",
    "country": "USA",
    "state": "CA"
  }'
```

Save the returned `addressId`.

### 3. Create a Product

```bash
curl -X POST http://localhost:3003/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "sku": "TEST001",
    "slug": "test-product",
    "description": "A test product",
    "brand": "TestBrand",
    "price": 100,
    "salePrice": 80
  }'
```

Save the returned `productId`.

### 4. Add Product to Cart

```bash
curl -X POST http://localhost:3004/cart/add \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "YOUR_USER_ID",
    "productId": "YOUR_PRODUCT_ID",
    "quantity": 2
  }'
```

### 5. Create an Order

```bash
curl -X POST http://localhost:3005/orders/create \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "YOUR_USER_ID",
    "addressId": "YOUR_ADDRESS_ID",
    "paymentMethod": "CARD"
  }'
```

## Troubleshooting

### MongoDB Connection Issues

If services can't connect to MongoDB:

1. Check if MongoDB containers are running:
```bash
docker ps
```

2. Restart MongoDB:
```bash
docker-compose down
docker-compose up -d
```

### Port Already in Use

If you get "port already in use" errors:

1. Check what's using the port:
```bash
# Linux/Mac
lsof -i :3001

# Windows
netstat -ano | findstr :3001
```

2. Kill the process or change the port in the service's `.env` file.

### Service Won't Start

1. Check if dependencies are installed:
```bash
cd services/SERVICE_NAME
npm install
```

2. Check the logs for errors
3. Ensure MongoDB is running

### Inter-Service Communication Errors

If Cart or Orders service can't communicate with other services:

1. Ensure all services are running
2. Check the service URLs in `.env` files
3. Verify network connectivity

## Production Deployment

For production deployment:

1. Build all services:
```bash
cd services/users && npm run build
cd ../user-address && npm run build
cd ../products && npm run build
cd ../cart && npm run build
cd ../orders && npm run build
```

2. Use environment-specific `.env` files
3. Use a process manager like PM2
4. Set up proper MongoDB replica sets
5. Implement API Gateway (e.g., Kong, Nginx)
6. Add monitoring and logging
7. Implement proper security measures

## Next Steps

- Explore the API endpoints in `API_EXAMPLES.md`
- Implement authentication middleware
- Add API Gateway
- Set up monitoring and logging
- Write tests
- Add CI/CD pipeline

