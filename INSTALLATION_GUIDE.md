# Complete Installation and Setup Guide

## Step-by-Step Installation

### Step 1: Install Root Dependencies

```bash
npm install
```

This installs the root package dependencies including `concurrently` for running multiple services.

### Step 2: Install All Microservices Dependencies

```bash
npm run install:all
```

This command will:
- Navigate to each service directory
- Run `npm install` in each service
- Install all required packages including @nestjs/swagger

**Expected Output:**
```
Installing dependencies for all services...
Installing users service dependencies...
Installing user-address service dependencies...
Installing products service dependencies...
Installing cart service dependencies...
Installing orders service dependencies...
All dependencies installed successfully!
```

### Step 3: Start MongoDB

#### Option A: Using Docker (Recommended)

```bash
npm run docker:up
```

This starts a single MongoDB container on port 27017.

**Verify MongoDB is running:**
```bash
docker ps
```

You should see:
```
CONTAINER ID   IMAGE       PORTS                      NAMES
xxxxx          mongo:7.0   0.0.0.0:27017->27017/tcp   mongodb-ecommerce
```

#### Option B: Local MongoDB Installation

If you have MongoDB installed locally, ensure it's running on port 27017:

```bash
# Check if MongoDB is running
mongosh --eval "db.version()"
```

### Step 4: Start All Services

```bash
npm run start:all
```

This starts all 5 microservices concurrently.

**Expected Output:**
```
[users] Users Service is running on: http://localhost:3001
[users] Swagger documentation: http://localhost:3001/api
[address] User Address Service is running on: http://localhost:3002
[address] Swagger documentation: http://localhost:3002/api
[products] Products Service is running on: http://localhost:3003
[products] Swagger documentation: http://localhost:3003/api
[cart] Cart Service is running on: http://localhost:3004
[cart] Swagger documentation: http://localhost:3004/api
[orders] Orders Service is running on: http://localhost:3005
[orders] Swagger documentation: http://localhost:3005/api
```

### Step 5: Verify Services

Open your browser and check:

1. **Users Service**: http://localhost:3001/api
2. **Address Service**: http://localhost:3002/api
3. **Products Service**: http://localhost:3003/api
4. **Cart Service**: http://localhost:3004/api
5. **Orders Service**: http://localhost:3005/api

You should see the Swagger UI for each service.

## Database Configuration

All services connect to the same MongoDB instance but use different databases:

- **Users Service**: `mongodb://localhost:27017/users_db`
- **Address Service**: `mongodb://localhost:27017/address_db`
- **Products Service**: `mongodb://localhost:27017/products_db`
- **Cart Service**: `mongodb://localhost:27017/cart_db`
- **Orders Service**: `mongodb://localhost:27017/orders_db`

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

**Save the `userId` from the response.**

### 2. Create a Product

```bash
curl -X POST http://localhost:3003/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15 Pro",
    "sku": "IPH15PRO",
    "slug": "iphone-15-pro",
    "description": "Latest iPhone",
    "brand": "Apple",
    "price": 999,
    "salePrice": 899,
    "stock": 100
  }'
```

**Save the `_id` (productId) from the response.**

### 3. Create an Address

```bash
curl -X POST http://localhost:3002/address \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "YOUR_USER_ID",
    "doorNo": "123",
    "street": "Main Street",
    "city": "New York",
    "district": "Manhattan",
    "postalCode": "10001",
    "country": "USA",
    "state": "NY"
  }'
```

**Save the `_id` (addressId) from the response.**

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

## Troubleshooting

### Issue: Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::3001`

**Solution:**
```bash
# Find process using the port (Windows)
netstat -ano | findstr :3001

# Find process using the port (Linux/Mac)
lsof -i :3001

# Kill the process
# Windows: taskkill /PID <PID> /F
# Linux/Mac: kill -9 <PID>
```

### Issue: MongoDB Connection Failed

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution:**
```bash
# Check if MongoDB is running
docker ps

# If not running, start it
npm run docker:up

# Or restart it
npm run docker:down
npm run docker:up
```

### Issue: Module Not Found

**Error:** `Cannot find module '@nestjs/swagger'`

**Solution:**
```bash
# Reinstall dependencies for specific service
cd services/SERVICE_NAME
npm install

# Or reinstall all
npm run install:all
```

## Next Steps

- Explore APIs using Swagger UI
- Test all endpoints
- Check MongoDB databases
- Review logs for any errors
- Start building your frontend!

Happy coding! 🚀

