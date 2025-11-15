# E-commerce Microservices Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT / FRONTEND                        │
│                    (Browser, Mobile App, etc.)                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP/REST
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│    Users     │    │   Address    │    │   Products   │
│   Service    │    │   Service    │    │   Service    │
│  Port 3001   │    │  Port 3002   │    │  Port 3003   │
│              │    │              │    │              │
│ Swagger: /api│    │ Swagger: /api│    │ Swagger: /api│
└──────┬───────┘    └──────┬───────┘    └──────┬───────┘
       │                   │                    │
       │                   │                    │ HTTP
       │                   │                    │
       ▼                   ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   users_db   │    │  address_db  │    │ products_db  │
└──────────────┘    └──────────────┘    └──────────────┘
                                                │
                                                │
        ┌───────────────────────────────────────┘
        │
        ▼
┌──────────────┐                         ┌──────────────┐
│     Cart     │◄────────────────────────┤    Orders    │
│   Service    │      HTTP REST          │   Service    │
│  Port 3004   │                         │  Port 3005   │
│              │                         │              │
│ Swagger: /api│                         │ Swagger: /api│
└──────┬───────┘                         └──────┬───────┘
       │                                        │
       │                                        │
       ▼                                        ▼
┌──────────────┐                         ┌──────────────┐
│   cart_db    │                         │  orders_db   │
└──────────────┘                         └──────────────┘
       ▲                                        │
       │                                        │
       └────────────────────────────────────────┘
                    HTTP REST

═══════════════════════════════════════════════════════════════════
                    MongoDB Instance (Port 27017)
═══════════════════════════════════════════════════════════════════
```

## Service Communication Flow

### 1. User Registration & Authentication Flow
```
Client → Users Service (POST /users/signup)
         ↓
      users_db (Create user with hashed password)
         ↓
      Return JWT token
```

### 2. Product Browsing Flow
```
Client → Products Service (GET /products)
         ↓
      products_db (Fetch products)
         ↓
      Return product list
```

### 3. Add to Cart Flow
```
Client → Cart Service (POST /cart/add)
         ↓
      Cart Service → Products Service (GET /products/:id)
         ↓
      Fetch product price
         ↓
      cart_db (Save cart with calculated total)
         ↓
      Return updated cart
```

### 4. Order Creation Flow
```
Client → Orders Service (POST /orders/create)
         ↓
      Orders Service → Cart Service (GET /cart/:userId)
         ↓
      Fetch cart items
         ↓
      Orders Service → Address Service (GET /address/:id)
         ↓
      Validate delivery address
         ↓
      orders_db (Create order)
         ↓
      Orders Service → Cart Service (DELETE /cart/clear/:userId)
         ↓
      Clear cart after order
         ↓
      Return order confirmation
```

## Database Schema Overview

### users_db
```
users
├── _id (ObjectId)
├── name (String)
├── email (String, unique)
├── countryCode (String)
├── mobileNumber (String)
├── password (String, hashed)
├── createdAt (Date)
└── updatedAt (Date)

Index: { countryCode: 1, mobileNumber: 1 } (unique)
```

### address_db
```
addresses
├── _id (ObjectId)
├── userId (ObjectId)
├── doorNo (String)
├── street (String)
├── city (String)
├── district (String)
├── postalCode (String)
├── country (String)
├── state (String)
├── createdAt (Date)
└── updatedAt (Date)

Index: { userId: 1 }
```

### products_db
```
products
├── _id (ObjectId)
├── name (String)
├── sku (String, unique)
├── slug (String, unique)
├── description (String)
├── brand (String)
├── price (Number)
├── salePrice (Number)
├── stock (Number)
├── images (Array)
├── tags (Array)
├── manufactureDate (Date)
├── expiryDate (Date)
├── createdAt (Date)
└── updatedAt (Date)

Indexes: { sku: 1 }, { slug: 1 }
```

### cart_db
```
carts
├── _id (ObjectId)
├── userId (ObjectId, unique)
├── items (Array)
│   ├── productId (ObjectId)
│   ├── quantity (Number)
│   └── totalItemPrice (Number)
├── cartTotal (Number)
├── itemCount (Number)
├── createdAt (Date)
└── updatedAt (Date)

Index: { userId: 1 } (unique)
```

### orders_db
```
orders
├── _id (ObjectId)
├── userId (ObjectId)
├── addressId (ObjectId)
├── items (Array)
│   ├── productId (ObjectId)
│   ├── productName (String)
│   ├── quantity (Number)
│   ├── price (Number)
│   └── totalItemPrice (Number)
├── orderTotal (Number)
├── paymentMethod (Enum: CASH, CARD, UPI, NET_BANKING)
├── paymentStatus (Enum: PENDING, COMPLETED, FAILED, REFUNDED)
├── orderStatus (Enum: PENDING, CONFIRMED, PROCESSING, SHIPPED, DELIVERED, CANCELLED)
├── transactionId (String)
├── createdAt (Date)
└── updatedAt (Date)

Index: { userId: 1 }
```

## Technology Stack

```
┌─────────────────────────────────────────┐
│           Application Layer             │
├─────────────────────────────────────────┤
│  NestJS 10.x (Node.js Framework)        │
│  TypeScript                             │
│  Express.js                             │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│          Documentation Layer            │
├─────────────────────────────────────────┤
│  Swagger/OpenAPI 3.0                    │
│  @nestjs/swagger                        │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│           Security Layer                │
├─────────────────────────────────────────┤
│  JWT (JSON Web Tokens)                  │
│  bcrypt (Password Hashing)              │
│  class-validator (Input Validation)     │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│           Database Layer                │
├─────────────────────────────────────────┤
│  MongoDB 7.0                            │
│  Mongoose ODM                           │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│        Communication Layer              │
├─────────────────────────────────────────┤
│  HTTP/REST APIs                         │
│  @nestjs/axios                          │
│  CORS                                   │
└─────────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Load Balancer                        │
│                   (Nginx / AWS ALB)                     │
└────────────────────────┬────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   Service    │  │   Service    │  │   Service    │
│  Instance 1  │  │  Instance 2  │  │  Instance 3  │
└──────────────┘  └──────────────┘  └──────────────┘
        │                │                │
        └────────────────┼────────────────┘
                         │
                         ▼
              ┌──────────────────┐
              │  MongoDB Cluster │
              │  (Replica Set)   │
              └──────────────────┘
```

## Scalability Features

✅ **Horizontal Scaling**: Each service can be scaled independently
✅ **Database Isolation**: Separate databases prevent bottlenecks
✅ **Stateless Services**: No session storage, uses JWT
✅ **Async Communication**: Non-blocking inter-service calls
✅ **Caching Ready**: Can add Redis for caching
✅ **Load Balancing**: Multiple instances per service

## Security Features

✅ **Authentication**: JWT with secure secret
✅ **Password Security**: bcrypt hashing
✅ **Input Validation**: class-validator on all inputs
✅ **CORS**: Configurable cross-origin requests
✅ **Database Security**: Separate databases per service
✅ **API Documentation**: Swagger with authentication support

This architecture is production-ready and scalable! 🚀

