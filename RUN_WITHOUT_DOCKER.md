# Running Without Docker

If you don't have Docker installed, you can run MongoDB locally.

## Option 1: Install MongoDB Locally

### Windows

1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Install MongoDB
3. MongoDB will automatically start on port 27017

**Verify MongoDB is running:**
```bash
mongosh --eval "db.version()"
```

### Linux (Ubuntu/Debian)

```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod

# Enable MongoDB to start on boot
sudo systemctl enable mongod
```

### macOS

```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community@7.0

# Start MongoDB
brew services start mongodb-community@7.0
```

## Option 2: Use MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a free cluster
4. Get your connection string
5. Update the `.env` files in each service with your connection string

Example:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/users_db?retryWrites=true&w=majority
```

## Option 3: Use MongoDB in WSL (Windows Subsystem for Linux)

If you're on Windows and have WSL installed:

```bash
# In WSL terminal
sudo apt-get update
sudo apt-get install -y mongodb
sudo service mongodb start
```

## Verify MongoDB Connection

Once MongoDB is running, test the connection:

```bash
# Using mongosh
mongosh

# You should see:
# Current Mongosh Log ID: xxxxx
# Connecting to: mongodb://127.0.0.1:27017/
# Using MongoDB: 7.0.x
```

## Start All Services

Once MongoDB is running on port 27017, start all services:

```bash
npm run start:all
```

## Check MongoDB Databases

After running the services and creating some data:

```bash
# Connect to MongoDB
mongosh

# List all databases
show dbs

# You should see:
# users_db
# address_db
# products_db
# cart_db
# orders_db

# Switch to a database
use users_db

# Show collections
show collections

# Query data
db.users.find()
```

## Troubleshooting

### MongoDB Not Starting

**Windows:**
- Check Services (services.msc) for "MongoDB Server"
- Start it manually if stopped

**Linux:**
```bash
sudo systemctl status mongod
sudo systemctl start mongod
```

**macOS:**
```bash
brew services list
brew services start mongodb-community@7.0
```

### Connection Refused

If you get "Connection refused" errors:

1. Check if MongoDB is running:
```bash
# Windows
tasklist | findstr mongod

# Linux/Mac
ps aux | grep mongod
```

2. Check if port 27017 is open:
```bash
# Windows
netstat -ano | findstr :27017

# Linux/Mac
lsof -i :27017
```

3. Check MongoDB logs:
```bash
# Windows: C:\Program Files\MongoDB\Server\7.0\log\mongod.log
# Linux: /var/log/mongodb/mongod.log
# macOS: /usr/local/var/log/mongodb/mongo.log
```

## Alternative: Use Docker Desktop

If you want to use Docker:

1. Download Docker Desktop: https://www.docker.com/products/docker-desktop
2. Install and start Docker Desktop
3. Run: `docker compose up -d`

This is the easiest way to run MongoDB without installing it directly.

## Summary

**Easiest Options:**
1. **Docker Desktop** (if you can install it) - Just run `docker compose up -d`
2. **MongoDB Atlas** (cloud) - No local installation needed
3. **Local MongoDB** - Install MongoDB Community Server

All services are configured to connect to `mongodb://localhost:27017` with different database names, so once MongoDB is running, everything should work!

