# API Examples

## Users Service (Port 3001)

### 1. User Signup
```bash
curl -X POST http://localhost:3001/users/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "countryCode": "+1",
    "mobileNumber": "1234567890",
    "password": "password123"
  }'
```

### 2. User Sign In
```bash
curl -X POST http://localhost:3001/users/signin \
  -H "Content-Type: application/json" \
  -d '{
    "countryCode": "+1",
    "mobileNumber": "1234567890",
    "password": "password123"
  }'
```

### 3. List Users
```bash
curl http://localhost:3001/users?page=1&limit=10
```

### 4. Get User by ID
```bash
curl http://localhost:3001/users/{userId}
```

### 5. Update User
```bash
curl -X PUT http://localhost:3001/users/{userId} \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated"
  }'
```

### 6. Delete User
```bash
curl -X DELETE http://localhost:3001/users/{userId}
```

## User Address Service (Port 3002)

### 1. Create Address
```bash
curl -X POST http://localhost:3002/address \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID_HERE",
    "doorNo": "123",
    "street": "Main Street",
    "city": "New York",
    "district": "Manhattan",
    "postalCode": "10001",
    "country": "USA",
    "state": "NY"
  }'
```

### 2. Get Addresses by User ID
```bash
curl http://localhost:3002/address/user/{userId}
```

### 3. Get Address Details
```bash
curl http://localhost:3002/address/{addressId}
```

### 4. Update Address
```bash
curl -X PUT http://localhost:3002/address/{addressId} \
  -H "Content-Type: application/json" \
  -d '{
    "doorNo": "456",
    "street": "Updated Street"
  }'
```

### 5. Delete Address
```bash
curl -X DELETE http://localhost:3002/address/{addressId}
```

## Products Service (Port 3003)

### 1. Create Product
```bash
curl -X POST http://localhost:3003/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15 Pro",
    "sku": "IPH15PRO001",
    "slug": "iphone-15-pro",
    "description": "Latest iPhone model",
    "brand": "Apple",
    "tags": ["smartphone", "electronics"],
    "price": 999,
    "salePrice": 899,
    "discountPercentage": 10,
    "images": ["image1.jpg", "image2.jpg"],
    "weight": "200g",
    "manufactureDate": "2024-01-01",
    "expiryDate": "2026-01-01"
  }'
```

### 2. List Products
```bash
curl "http://localhost:3003/products?page=1&limit=10&search=iphone"
```

### 3. Get Product Details
```bash
curl http://localhost:3003/products/{productId}
```

### 4. Update Product
```bash
curl -X PUT http://localhost:3003/products/{productId} \
  -H "Content-Type: application/json" \
  -d '{
    "price": 949,
    "salePrice": 849
  }'
```

### 5. Delete Product
```bash
curl -X DELETE http://localhost:3003/products/{productId}
```

## Cart Service (Port 3004)

### 1. Add to Cart
```bash
curl -X POST http://localhost:3004/cart/add \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID_HERE",
    "productId": "PRODUCT_ID_HERE",
    "quantity": 2
  }'
```

### 2. Update Cart Item
```bash
curl -X PUT http://localhost:3004/cart/update \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID_HERE",
    "productId": "PRODUCT_ID_HERE",
    "quantity": 3
  }'
```

### 3. Remove from Cart
```bash
curl -X DELETE http://localhost:3004/cart/remove \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID_HERE",
    "productId": "PRODUCT_ID_HERE"
  }'
```

### 4. Get User Cart
```bash
curl http://localhost:3004/cart/{userId}
```

### 5. Clear Cart
```bash
curl -X DELETE http://localhost:3004/cart/clear/{userId}
```

## Orders Service (Port 3005)

### 1. Create Order
```bash
curl -X POST http://localhost:3005/orders/create \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID_HERE",
    "addressId": "ADDRESS_ID_HERE",
    "paymentMethod": "CARD"
  }'
```

### 2. List Orders by User
```bash
curl "http://localhost:3005/orders/user/{userId}?page=1&limit=10"
```

### 3. Get Order Details
```bash
curl http://localhost:3005/orders/{orderId}
```

### 4. Update Order Status
```bash
curl -X PUT http://localhost:3005/orders/update-status \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "ORDER_ID_HERE",
    "orderStatus": "CONFIRMED"
  }'
```

### 5. Update Payment Status
```bash
curl -X PUT http://localhost:3005/orders/update-payment \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "ORDER_ID_HERE",
    "paymentStatus": "COMPLETED",
    "transactionId": "TXN123456"
  }'
```

### 6. Cancel Order
```bash
curl -X PUT http://localhost:3005/orders/cancel/{orderId}
```

### 7. List All Orders (Admin)
```bash
curl "http://localhost:3005/orders?page=1&limit=10"
```

## Payment Methods
- CASH
- CARD
- UPI
- NET_BANKING

## Payment Status
- PENDING
- COMPLETED
- FAILED
- REFUNDED

## Order Status
- PENDING
- CONFIRMED
- PROCESSING
- SHIPPED
- DELIVERED
- CANCELLED

