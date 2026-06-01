# Scalable Blog API

A production-ready Node.js & Express REST API for a blogging platform with MongoDB, JWT authentication, and comprehensive middleware.

## Features ✨

- ✅ **User Authentication** - JWT-based register & login
- ✅ **CRUD Operations** - Full blog management (Create, Read, Update, Delete)
- ✅ **Database** - MongoDB with Mongoose ODM
- ✅ **Security** - Password hashing, JWT tokens, CORS
- ✅ **Logging** - Request/response logging middleware
- ✅ **Error Handling** - Centralized error handling with custom messages
- ✅ **User Interactions** - Like & comment on blogs
- ✅ **Pagination** - Get blogs with pagination support
- ✅ **Postman Ready** - Complete API collection included

## Requirements

- Node.js v16+
- MongoDB (local or Atlas)
- npm or yarn

## Installation

1. **Clone and install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Setup environment variables:**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your MongoDB URI and JWT secret:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blog-app?retryWrites=true&w=majority
   PORT=5000
   JWT_SECRET=your_super_secret_key_change_in_production
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

3. **Start the server:**
   ```bash
   npm run dev    # With nodemon (development)
   npm start      # Production
   ```

   Server runs on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/update` - Update profile (Protected)
- `POST /api/auth/logout` - Logout (Protected)

### Blogs
- `GET /api/blogs` - Get all published blogs (with pagination)
- `GET /api/blogs/:id` - Get single blog by ID
- `GET /api/blogs/user/:userId` - Get user's published blogs
- `POST /api/blogs` - Create new blog (Protected)
- `PUT /api/blogs/:id` - Update blog (Protected, author only)
- `DELETE /api/blogs/:id` - Delete blog (Protected, author only)
- `PUT /api/blogs/:id/like` - Like/unlike blog (Protected)
- `POST /api/blogs/:id/comments` - Add comment (Protected)
- `DELETE /api/blogs/:id/comments/:commentId` - Delete comment (Protected)

## Testing with Postman

1. Import `Postman_Collection.json` into Postman
2. Register a new user via `/api/auth/register`
3. Copy the token from login response
4. Set `Authorization: Bearer {token}` header for protected routes
5. Test all endpoints

**Quick Test:**
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123","confirmPassword":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get all blogs
curl http://localhost:5000/api/blogs
```

## Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Auth logic
│   └── blogController.js     # Blog logic
├── middleware/
│   ├── authMiddleware.js     # JWT verification
│   ├── errorMiddleware.js    # Error handling
│   └── loggerMiddleware.js   # Request logging
├── models/
│   ├── User.js               # User schema
│   └── Blog.js               # Blog schema
├── routes/
│   ├── authRoutes.js         # Auth endpoints
│   └── blogRoutes.js         # Blog endpoints
├── app.js                    # Express app
├── .env.example              # Environment template
└── package.json
```

## Middleware Stack

1. **CORS** - Enable cross-origin requests
2. **Express JSON** - Parse JSON bodies
3. **Logger** - Log all requests with timing
4. **Auth** - JWT verification for protected routes
5. **Error Handler** - Centralized error handling

## Authentication Flow

1. User registers with username, email, password
2. Password is hashed using bcryptjs (10 salt rounds)
3. Login returns JWT token (valid for 7 days by default)
4. Include token in `Authorization: Bearer {token}` header
5. Middleware verifies token and attaches user to request

## Error Handling

All errors return standardized JSON response:
```json
{
  "success": false,
  "message": "Error description"
}
```

Handled errors:
- Validation errors (400)
- Unauthorized access (401)
- Forbidden (403)
- Not found (404)
- Duplicate entries (400)
- Server errors (500)

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT token-based authentication
- ✅ Protected routes with middleware
- ✅ CORS enabled
- ✅ Error stack hidden in production
- ✅ No sensitive data in responses
- ✅ Authorization checks (user ownership)

## Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use environment variables for secrets
3. Deploy to Heroku, Railway, AWS, or similar
4. Ensure MongoDB Atlas allows your server IP

## Development Tips

- Use `npm run dev` to auto-reload on file changes
- Check `.npm/_logs` for detailed error logs
- Use Postman for API testing
- Monitor MongoDB connections in console
- Keep `.env` file secure (add to `.gitignore`)

## Troubleshooting

**MongoDB Connection Error:**
- Verify `MONGO_URI` in `.env`
- Check MongoDB Atlas network access
- Ensure IP whitelist includes your server

**JWT Token Issues:**
- Verify `JWT_SECRET` matches between login and protected routes
- Check token expiration (`JWT_EXPIRE`)
- Ensure `Authorization` header format: `Bearer {token}`

**Port Already in Use:**
```bash
# Kill process on port 5000 (Unix/Mac)
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env
```

## Future Enhancements

- [ ] Email notifications
- [ ] Blog search with filters
- [ ] User roles (admin, moderator)
- [ ] Rate limiting
- [ ] Caching with Redis
- [ ] File upload for images
- [ ] API documentation with Swagger
- [ ] Unit and integration tests

## License

ISC

## Support

For issues or questions, check the documentation or create an issue.
