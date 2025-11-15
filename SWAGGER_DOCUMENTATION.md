# Swagger API Documentation

All microservices now have Swagger UI documentation enabled!

## Access Swagger UI

Once all services are running, you can access the interactive API documentation at:

- **Users Service**: http://localhost:3001/api
- **User Address Service**: http://localhost:3002/api
- **Products Service**: http://localhost:3003/api
- **Cart Service**: http://localhost:3004/api
- **Orders Service**: http://localhost:3005/api

## Features

Each Swagger UI provides:

✅ **Interactive API Testing** - Test APIs directly from the browser
✅ **Request/Response Examples** - See example payloads for each endpoint
✅ **Schema Documentation** - View all DTOs and their validation rules
✅ **Try It Out** - Execute API calls with custom parameters
✅ **Response Codes** - See all possible HTTP response codes
✅ **Model Definitions** - Explore data structures

## What's Included

### 1. Users Service (Port 3001)
- POST /users/signup - User registration
- POST /users/signin - User authentication
- GET /users - List all users (paginated)
- GET /users/:id - Get user by ID
- PUT /users/:id - Update user
- DELETE /users/:id - Delete user

### 2. User Address Service (Port 3002)
- POST /address - Create new address
- GET /address/user/:userId - Get all addresses for a user
- GET /address/:id - Get address by ID
- PUT /address/:id - Update address
- DELETE /address/:id - Delete address

### 3. Products Service (Port 3003)
- POST /products - Create new product
- GET /products - List all products (with search & pagination)
- GET /products/:id - Get product by ID
- PUT /products/:id - Update product
- DELETE /products/:id - Delete product

### 4. Cart Service (Port 3004)
- POST /cart/add - Add item to cart
- PUT /cart/update - Update cart item quantity
- DELETE /cart/remove - Remove item from cart
- GET /cart/:userId - Get user's cart
- DELETE /cart/clear/:userId - Clear user's cart

### 5. Orders Service (Port 3005)
- POST /orders/create - Create new order
- GET /orders/user/:userId - Get user's orders
- GET /orders/:orderId - Get order details
- PUT /orders/update-status - Update order status (Admin)
- PUT /orders/update-payment - Update payment status
- PUT /orders/cancel/:orderId - Cancel order
- GET /orders - List all orders (Admin)

## How to Use Swagger UI

### Step 1: Start All Services
```bash
npm run start:all
```

### Step 2: Open Swagger UI
Navigate to any service's Swagger URL (e.g., http://localhost:3001/api)

### Step 3: Explore APIs
- Click on any endpoint to expand it
- View request parameters and body schema
- See response examples

### Step 4: Test APIs
1. Click "Try it out" button
2. Fill in the required parameters
3. Click "Execute"
4. View the response

## Example: Testing User Signup

1. Go to http://localhost:3001/api
2. Find `POST /users/signup`
3. Click "Try it out"
4. Modify the request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "countryCode": "+1",
  "mobileNumber": "1234567890",
  "password": "password123"
}
```
5. Click "Execute"
6. See the response with user ID and JWT token

## API Documentation Features

### Request Body Examples
All DTOs include example values:
- `@ApiProperty({ example: 'value', description: 'field description' })`

### Response Documentation
Each endpoint documents:
- Success responses (200, 201)
- Error responses (400, 404, 409, 500)

### Query Parameters
Documented with examples:
- `@ApiQuery({ name: 'page', example: 1 })`

### Path Parameters
Documented with descriptions:
- `@ApiParam({ name: 'id', description: 'User ID' })`

## Benefits

1. **No Postman Needed** - Test APIs directly in browser
2. **Auto-Generated** - Documentation stays in sync with code
3. **Interactive** - Execute real API calls
4. **Shareable** - Send Swagger URL to team members
5. **Standards-Based** - OpenAPI 3.0 specification

## Export API Specification

You can export the OpenAPI JSON specification:

```bash
# Users Service
curl http://localhost:3001/api-json > users-api.json

# Address Service
curl http://localhost:3002/api-json > address-api.json

# Products Service
curl http://localhost:3003/api-json > products-api.json

# Cart Service
curl http://localhost:3004/api-json > cart-api.json

# Orders Service
curl http://localhost:3005/api-json > orders-api.json
```

These JSON files can be imported into Postman, Insomnia, or other API tools.

## Next Steps

- Add authentication to Swagger (Bearer token support)
- Add more detailed response schemas
- Include error response examples
- Add request/response interceptors
- Document rate limiting
- Add API versioning

Enjoy exploring your APIs with Swagger! 🚀

