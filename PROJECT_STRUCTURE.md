# Project Structure

```
ecommerce/
├── services/
│   ├── users/                          # Users Microservice (Port 3001)
│   │   ├── src/
│   │   │   ├── users/
│   │   │   │   ├── schemas/
│   │   │   │   │   └── user.schema.ts
│   │   │   │   ├── dto/
│   │   │   │   │   ├── create-user.dto.ts
│   │   │   │   │   ├── update-user.dto.ts
│   │   │   │   │   └── signin-user.dto.ts
│   │   │   │   ├── users.controller.ts
│   │   │   │   ├── users.service.ts
│   │   │   │   └── users.module.ts
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── nest-cli.json
│   │   └── .env
│   │
│   ├── user-address/                   # User Address Microservice (Port 3002)
│   │   ├── src/
│   │   │   ├── address/
│   │   │   │   ├── schemas/
│   │   │   │   │   └── address.schema.ts
│   │   │   │   ├── dto/
│   │   │   │   │   ├── create-address.dto.ts
│   │   │   │   │   └── update-address.dto.ts
│   │   │   │   ├── address.controller.ts
│   │   │   │   ├── address.service.ts
│   │   │   │   └── address.module.ts
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── nest-cli.json
│   │   └── .env
│   │
│   ├── products/                       # Products Microservice (Port 3003)
│   │   ├── src/
│   │   │   ├── products/
│   │   │   │   ├── schemas/
│   │   │   │   │   └── product.schema.ts
│   │   │   │   ├── dto/
│   │   │   │   │   ├── create-product.dto.ts
│   │   │   │   │   └── update-product.dto.ts
│   │   │   │   ├── products.controller.ts
│   │   │   │   ├── products.service.ts
│   │   │   │   └── products.module.ts
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── nest-cli.json
│   │   └── .env
│   │
│   ├── cart/                           # Cart Microservice (Port 3004)
│   │   ├── src/
│   │   │   ├── cart/
│   │   │   │   ├── schemas/
│   │   │   │   │   └── cart.schema.ts
│   │   │   │   ├── dto/
│   │   │   │   │   ├── add-to-cart.dto.ts
│   │   │   │   │   ├── update-cart.dto.ts
│   │   │   │   │   └── remove-from-cart.dto.ts
│   │   │   │   ├── cart.controller.ts
│   │   │   │   ├── cart.service.ts
│   │   │   │   └── cart.module.ts
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── nest-cli.json
│   │   └── .env
│   │
│   └── orders/                         # Orders Microservice (Port 3005)
│       ├── src/
│       │   ├── orders/
│       │   │   ├── schemas/
│       │   │   │   └── order.schema.ts
│       │   │   ├── dto/
│       │   │   │   ├── create-order.dto.ts
│       │   │   │   ├── update-order-status.dto.ts
│       │   │   │   └── update-payment-status.dto.ts
│       │   │   ├── orders.controller.ts
│       │   │   ├── orders.service.ts
│       │   │   └── orders.module.ts
│       │   ├── app.module.ts
│       │   └── main.ts
│       ├── package.json
│       ├── tsconfig.json
│       ├── nest-cli.json
│       └── .env
│
├── docker-compose.yml                  # MongoDB containers configuration
├── package.json                        # Root package.json with scripts
├── .gitignore
├── README.md                           # Main documentation
├── API_EXAMPLES.md                     # API usage examples
├── SETUP_GUIDE.md                      # Detailed setup instructions
├── PROJECT_STRUCTURE.md                # This file
├── start-all.sh                        # Linux/Mac startup script
└── start-all.bat                       # Windows startup script
```

## Database Structure

Each microservice has its own MongoDB database:

- **users_db** (Port 27017) - Users collection
- **address_db** (Port 27018) - Addresses collection
- **products_db** (Port 27019) - Products collection
- **cart_db** (Port 27020) - Carts collection
- **orders_db** (Port 27021) - Orders collection

## Service Communication

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       ├──────────────────────────────────────────┐
       │                                          │
       ▼                                          ▼
┌─────────────┐                          ┌─────────────┐
│   Users     │                          │   Address   │
│  Service    │                          │   Service   │
│  (3001)     │                          │   (3002)    │
└─────────────┘                          └─────────────┘
       │                                          │
       │                                          │
       ▼                                          ▼
┌─────────────┐      HTTP REST API       ┌─────────────┐
│  Products   │◄─────────────────────────┤    Cart     │
│  Service    │                          │   Service   │
│  (3003)     │                          │   (3004)    │
└─────────────┘                          └──────┬──────┘
                                                │
                                                │ HTTP
                                                ▼
                                         ┌─────────────┐
                                         │   Orders    │
                                         │   Service   │
                                         │   (3005)    │
                                         └─────────────┘
```

## Key Features by Service

### Users Service
- JWT authentication
- Password hashing with bcrypt
- Unique email and mobile number validation
- User CRUD operations

### User Address Service
- Multiple addresses per user
- Address CRUD operations
- User-based address filtering

### Products Service
- Product catalog management
- Search functionality
- SKU and slug uniqueness
- Image and metadata support

### Cart Service
- Real-time cart management
- Product price fetching from Products service
- Automatic total calculation
- Cart persistence

### Orders Service
- Order creation from cart
- Multi-service integration (Cart + Address)
- Order status tracking
- Payment status management
- Order cancellation logic

