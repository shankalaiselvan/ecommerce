# Quick Start Guide

Get your e-commerce microservices up and running in 5 minutes!

## Prerequisites

- Node.js v18+
- Docker Desktop (for MongoDB)

## Installation (3 commands)

```bash
# 1. Install dependencies
npm install && npm run install:all

# 2. Start MongoDB databases
npm run docker:up

# 3. Start all microservices
npm run start:all
```

That's it! All 5 microservices are now running.

## Service URLs

- **Users**: http://localhost:3001
- **Address**: http://localhost:3002
- **Products**: http://localhost:3003
- **Cart**: http://localhost:3004
- **Orders**: http://localhost:3005

## Test the APIs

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

**Response:** You'll get a `userId` and `token`. Save the `userId`.

### 2. Create a Product

```bash
curl -X POST http://localhost:3003/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15",
    "sku": "IPH15",
    "slug": "iphone-15",
    "price": 999,
    "salePrice": 899
  }'
```

**Response:** You'll get a `productId`. Save it.

### 3. Create an Address

```bash
curl -X POST http://localhost:3002/address \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "YOUR_USER_ID",
    "doorNo": "123",
    "street": "Main St",
    "city": "New York",
    "district": "Manhattan",
    "postalCode": "10001",
    "country": "USA",
    "state": "NY"
  }'
```

**Response:** You'll get an `addressId`. Save it.

### 4. Add to Cart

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

**Success!** You've completed a full e-commerce flow.

## View Your Data

```bash
# List all users
curl http://localhost:3001/users

# List all products
curl http://localhost:3003/products

# Get user cart
curl http://localhost:3004/cart/YOUR_USER_ID

# List user orders
curl http://localhost:3005/orders/user/YOUR_USER_ID
```

## Stop Services

```bash
# Stop all services: Press Ctrl+C in the terminal

# Stop MongoDB
npm run docker:down
```

## Next Steps

- 📖 Read [README.md](README.md) for detailed documentation
- 🔧 Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for troubleshooting
- 📡 Explore [API_EXAMPLES.md](API_EXAMPLES.md) for all API endpoints
- 🏗️ Review [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for architecture details

## Common Issues

**Port already in use?**
```bash
# Change the port in the service's .env file
# Example: services/users/.env
PORT=3011
```

**MongoDB connection failed?**
```bash
# Restart MongoDB
docker-compose down
docker-compose up -d
```

**Service won't start?**
```bash
# Reinstall dependencies
cd services/SERVICE_NAME
npm install
```

## Architecture Overview

```
Client
  ↓
┌─────────────────────────────────────┐
│  5 Independent Microservices        │
│  - Users (3001)                     │
│  - Address (3002)                   │
│  - Products (3003)                  │
│  - Cart (3004)                      │
│  - Orders (3005)                    │
└─────────────────────────────────────┘
  ↓
┌─────────────────────────────────────┐
│  5 Separate MongoDB Databases       │
│  - users_db (27017)                 │
│  - address_db (27018)               │
│  - products_db (27019)              │
│  - cart_db (27020)                  │
│  - orders_db (27021)                │
└─────────────────────────────────────┘
```

## Features

✅ Complete microservices architecture
✅ JWT authentication
✅ Password hashing
✅ Input validation
✅ Inter-service communication
✅ Separate databases per service
✅ RESTful APIs
✅ Error handling
✅ Pagination support
✅ Search functionality
✅ Docker support

Happy coding! 🚀

