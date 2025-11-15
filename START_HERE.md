# 🚀 START HERE - E-commerce Microservices

Welcome! This document will get you up and running in minutes.

## ✅ What's Already Done

1. ✅ All 5 microservices are fully implemented
2. ✅ All dependencies are installed
3. ✅ Swagger documentation is configured for all services
4. ✅ MongoDB connection URLs are configured (localhost:27017)
5. ✅ JWT secret is configured with secure key
6. ✅ All environment variables are set
7. ✅ All code is ready to run

## 🎯 What You Need to Do

### Only 2 Steps Required!

#### Step 1: Install MongoDB

You need MongoDB running on port 27017. Choose one option:

**Option A: Install MongoDB Community Server (5 minutes)**
1. Download: https://www.mongodb.com/try/download/community
2. Install and it will auto-start on port 27017
3. Done!

**Option B: Use MongoDB Atlas (Cloud - Free)**
1. Sign up: https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `.env` files in each service folder
5. Done!

See [RUN_WITHOUT_DOCKER.md](RUN_WITHOUT_DOCKER.md) for detailed instructions.

#### Step 2: Start All Services

```bash
npm run start:all
```

That's it! All 5 services will start.

## 🎉 You're Running!

Once services start, you'll see:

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

## 🌐 Access Swagger UI

Open your browser and visit any of these URLs:

- **Users API**: http://localhost:3001/api
- **Address API**: http://localhost:3002/api
- **Products API**: http://localhost:3003/api
- **Cart API**: http://localhost:3004/api
- **Orders API**: http://localhost:3005/api

## 🧪 Test Your First API

### Using Swagger UI (Easiest)

1. Go to http://localhost:3001/api
2. Click on `POST /users/signup`
3. Click "Try it out"
4. Click "Execute"
5. See the response!

### Using cURL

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

## 📚 Documentation

- **[FINAL_SETUP_SUMMARY.md](FINAL_SETUP_SUMMARY.md)** - Complete summary of what's done
- **[INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)** - Detailed installation steps
- **[SWAGGER_DOCUMENTATION.md](SWAGGER_DOCUMENTATION.md)** - How to use Swagger
- **[RUN_WITHOUT_DOCKER.md](RUN_WITHOUT_DOCKER.md)** - MongoDB installation guide
- **[API_EXAMPLES.md](API_EXAMPLES.md)** - All API examples
- **[README.md](README.md)** - Main documentation

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│           5 NestJS Microservices                │
├─────────────────────────────────────────────────┤
│  Users (3001) │ Address (3002) │ Products (3003)│
│  Cart (3004)  │ Orders (3005)                   │
└─────────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────────┐
│         MongoDB (localhost:27017)               │
├─────────────────────────────────────────────────┤
│  users_db │ address_db │ products_db            │
│  cart_db  │ orders_db                           │
└─────────────────────────────────────────────────┘
```

## 🎯 Features

- ✅ JWT Authentication
- ✅ Password Hashing (bcrypt)
- ✅ Input Validation
- ✅ Swagger Documentation
- ✅ Inter-Service Communication
- ✅ Separate Databases
- ✅ CORS Enabled
- ✅ Pagination & Search

## 🔧 Troubleshooting

### Services Won't Start?

**Check if MongoDB is running:**
```bash
mongosh --eval "db.version()"
```

**Check if ports are available:**
```bash
# Windows
netstat -ano | findstr :3001

# Linux/Mac
lsof -i :3001
```

### Need Help?

Check these files:
1. [FINAL_SETUP_SUMMARY.md](FINAL_SETUP_SUMMARY.md) - Complete setup info
2. [RUN_WITHOUT_DOCKER.md](RUN_WITHOUT_DOCKER.md) - MongoDB help
3. [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md) - Detailed steps

## 🎊 Next Steps

1. Install MongoDB (if not already installed)
2. Run `npm run start:all`
3. Open http://localhost:3001/api
4. Start testing your APIs!
5. Build your frontend!

## 📞 Quick Commands

```bash
# Start all services
npm run start:all

# Start individual service
npm run start:users

# Install dependencies (already done)
npm run install:all
```

## 🌟 You're Ready!

Everything is set up and ready to go. Just install MongoDB and run the services!

**Happy Coding! 🚀**

