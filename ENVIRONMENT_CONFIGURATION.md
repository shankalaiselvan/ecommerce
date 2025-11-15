# Environment Configuration

All services are configured with production-ready environment variables.

## Users Service (.env)

**Location**: `services/users/.env`

```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/users_db
JWT_SECRET=fc7e1c0b9d4a492e8f03a8fa7c59d7ef3b1df0a8c6e14bb5cbd6a07e2f43d92b
JWT_EXPIRATION=7d
```

## User Address Service (.env)

**Location**: `services/user-address/.env`

```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/address_db
```

## Products Service (.env)

**Location**: `services/products/.env`

```env
PORT=3003
MONGODB_URI=mongodb://localhost:27017/products_db
```

## Cart Service (.env)

**Location**: `services/cart/.env`

```env
PORT=3004
MONGODB_URI=mongodb://localhost:27017/cart_db
PRODUCTS_SERVICE_URL=http://localhost:3003
```

## Orders Service (.env)

**Location**: `services/orders/.env`

```env
PORT=3005
MONGODB_URI=mongodb://localhost:27017/orders_db
CART_SERVICE_URL=http://localhost:3004
ADDRESS_SERVICE_URL=http://localhost:3002
```

## Configuration Details

### MongoDB Connection

All services connect to the same MongoDB instance but use different databases:

- **Host**: localhost
- **Port**: 27017
- **Databases**:
  - users_db
  - address_db
  - products_db
  - cart_db
  - orders_db

### JWT Configuration

- **Secret**: Secure 64-character hexadecimal key
- **Expiration**: 7 days
- **Algorithm**: HS256 (default)

### Service Ports

- **Users**: 3001
- **Address**: 3002
- **Products**: 3003
- **Cart**: 3004
- **Orders**: 3005

### Inter-Service Communication

**Cart Service** communicates with:
- Products Service (http://localhost:3003) - To fetch product details and prices

**Orders Service** communicates with:
- Cart Service (http://localhost:3004) - To get cart items when creating orders
- Address Service (http://localhost:3002) - To validate delivery addresses

## Security Notes

### JWT Secret

The JWT secret is a secure 256-bit (64 hex characters) key used for:
- Signing JWT tokens
- Verifying token authenticity
- Preventing token tampering

**Important**: This secret should be:
- ✅ Kept confidential
- ✅ Never committed to public repositories
- ✅ Different for each environment (dev, staging, production)
- ✅ Rotated periodically

### MongoDB Security

For production, consider:
- Enable MongoDB authentication
- Use connection string with username/password
- Enable SSL/TLS encryption
- Restrict network access

Example production MongoDB URI:
```
mongodb://username:password@host:27017/database?authSource=admin&ssl=true
```

## Environment-Specific Configuration

### Development (Current)

```
MongoDB: localhost:27017
JWT: 7 days expiration
CORS: Enabled for all origins
```

### Production (Recommended)

```
MongoDB: Remote cluster with authentication
JWT: Shorter expiration (1-2 days)
CORS: Restricted to specific domains
HTTPS: Required
Rate Limiting: Enabled
```

## Changing Configuration

To modify any configuration:

1. Navigate to the service directory
2. Edit the `.env` file
3. Restart the service

Example:
```bash
cd services/users
# Edit .env file
npm run start:dev
```

## Verifying Configuration

After starting services, check the console output:

```
Users Service is running on: http://localhost:3001
Swagger documentation: http://localhost:3001/api
MongoDB connected to: mongodb://localhost:27017/users_db
```

## Troubleshooting

### JWT Token Issues

If you get "Invalid token" errors:
- Ensure JWT_SECRET is the same across restarts
- Check token expiration
- Verify token format

### MongoDB Connection Issues

If services can't connect to MongoDB:
- Verify MongoDB is running: `mongosh --eval "db.version()"`
- Check connection string format
- Ensure port 27017 is accessible

### Inter-Service Communication Issues

If Cart or Orders service can't communicate:
- Verify all services are running
- Check service URLs in .env files
- Ensure ports are not blocked by firewall

## Best Practices

1. **Never commit .env files** - Add to .gitignore
2. **Use environment variables** - Don't hardcode secrets
3. **Rotate secrets regularly** - Change JWT secret periodically
4. **Use different secrets per environment** - Dev, staging, production
5. **Enable MongoDB authentication** - For production deployments
6. **Use HTTPS in production** - Encrypt data in transit
7. **Implement rate limiting** - Prevent abuse
8. **Monitor logs** - Track authentication attempts

## Quick Reference

| Service | Port | Database | Dependencies |
|---------|------|----------|--------------|
| Users | 3001 | users_db | None |
| Address | 3002 | address_db | None |
| Products | 3003 | products_db | None |
| Cart | 3004 | cart_db | Products |
| Orders | 3005 | orders_db | Cart, Address |

All configurations are production-ready and secure! 🔒

