# E-commerce Microservices Architecture

A complete e-commerce backend built with NestJS microservices architecture and MongoDB.

## 🏗️ Architecture

This project consists of 5 independent microservices:

1. **Users Service** (Port 3001) - User authentication and management
2. **User Address Service** (Port 3002) - Address management
3. **Products Service** (Port 3003) - Product catalog management
4. **Cart Service** (Port 3004) - Shopping cart operations
5. **Orders Service** (Port 3005) - Order processing and management

Each service has its own MongoDB database for complete data isolation.

## ✨ Features

- ✅ Complete microservices architecture
- ✅ Swagger UI documentation for all services
- ✅ JWT authentication with bcrypt password hashing
- ✅ Input validation with class-validator
- ✅ Inter-service communication (REST APIs)
- ✅ Separate MongoDB databases per service
- ✅ Docker support for MongoDB
- ✅ CORS enabled
- ✅ Pagination and search functionality

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (v7.0 or higher)
- npm or yarn

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all microservices dependencies
npm run install:all
```

### 2. Start MongoDB Instance

Using Docker (Recommended):
```bash
npm run docker:up
```

This starts a single MongoDB instance on port 27017. All services connect to this instance with different database names.

### 3. Start All Services

```bash
npm run start:all
```

This will start all 5 microservices concurrently.

### 4. Start Individual Services

```bash
# Users Service
npm run start:users

# User Address Service
npm run start:address

# Products Service
npm run start:products

# Cart Service
npm run start:cart

# Orders Service
npm run start:orders
```

## 📚 Swagger API Documentation

All services include interactive Swagger UI documentation:

- **Users Service**: http://localhost:3001/api
- **User Address Service**: http://localhost:3002/api
- **Products Service**: http://localhost:3003/api
- **Cart Service**: http://localhost:3004/api
- **Orders Service**: http://localhost:3005/api

See [SWAGGER_DOCUMENTATION.md](SWAGGER_DOCUMENTATION.md) for detailed usage guide.

## 📡 API Endpoints

### Users Service (http://localhost:3001)

- `POST /users/signup` - User registration
- `POST /users/signin` - User login (Country Code + Mobile Number)
- `PUT /users/:id` - Update user
- `GET /users` - List all users (with pagination)
- `GET /users/:id` - Get user by ID
- `DELETE /users/:id` - Delete user

### User Address Service (http://localhost:3002)

- `POST /address` - Create address
- `GET /address/user/:userId` - Get addresses by user ID
- `GET /address/:id` - Get address details
- `PUT /address/:id` - Update address
- `DELETE /address/:id` - Delete address

### Products Service (http://localhost:3003)

- `POST /products` - Create product
- `GET /products` - List products (with pagination & search)
- `GET /products/:id` - Get product details
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### Cart Service (http://localhost:3004)

- `POST /cart/add` - Add item to cart
- `PUT /cart/update` - Update cart item quantity
- `DELETE /cart/remove` - Remove item from cart
- `GET /cart/:userId` - Get user cart
- `DELETE /cart/clear/:userId` - Clear cart

### Orders Service (http://localhost:3005)

- `POST /orders/create` - Create order
- `GET /orders/user/:userId` - List orders by user
- `GET /orders/:orderId` - Get order details
- `PUT /orders/update-status` - Update order status
- `PUT /orders/update-payment` - Update payment status
- `PUT /orders/cancel/:orderId` - Cancel order
- `GET /orders` - List all orders (Admin)

## 🗄️ Database Configuration

Each service connects to its own MongoDB database:

- Users: `mongodb://localhost:27017/users_db`
- Address: `mongodb://localhost:27018/address_db`
- Products: `mongodb://localhost:27019/products_db`
- Cart: `mongodb://localhost:27020/cart_db`
- Orders: `mongodb://localhost:27021/orders_db`

## 🔧 Environment Variables

Each service has its own `.env` file in `services/<service-name>/.env`

## 🛠️ Development

### Build Services

```bash
cd services/<service-name>
npm run build
```

### Production Mode

```bash
cd services/<service-name>
npm run start:prod
```

## 🐳 Docker Support

Start all MongoDB instances:
```bash
docker-compose up -d
```

Stop all MongoDB instances:
```bash
docker-compose down
```

## 📦 Tech Stack

- **Framework**: NestJS
- **Database**: MongoDB with Mongoose
- **Validation**: class-validator, class-transformer
- **Authentication**: JWT (Users Service)
- **HTTP Client**: Axios (Inter-service communication)

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Input validation on all endpoints
- Unique constraints on critical fields

## 📝 Notes

- All services use CORS enabled for development
- Inter-service communication uses HTTP REST APIs
- Each service is independently deployable
- Pagination is implemented on list endpoints
- Comprehensive error handling with proper HTTP status codes

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT

