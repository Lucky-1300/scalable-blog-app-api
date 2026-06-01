# Scalable Blog API 📚

A full-featured REST API for a blogging platform built with Node.js, Express, and MongoDB.

## Features 🌟

✅ User authentication with JWT tokens  
✅ Create, read, update, delete (CRUD) blog posts  
✅ Like and comment on blogs  
✅ User profiles with bio and profile pictures  
✅ Secure middleware stack  
✅ Error handling with custom messages  
✅ MongoDB with proper indexing  
✅ Request logging and monitoring  

## Tech Stack 🛠

- **Runtime**: Node.js v20+
- **Framework**: Express.js 5.2
- **Database**: MongoDB 9.6
- **Authentication**: JWT (jsonwebtoken 9.0.3)
- **Security**: bcryptjs 3.0.3
- **Utilities**: CORS, dotenv, nodemon

## Project Structure

```
backend/
├── config/              # Database configuration
│   └── db.js
├── controllers/         # Business logic
│   ├── authController.js    (Register, Login, Profile)
│   └── blogController.js    (CRUD, Like, Comment)
├── middleware/          # Custom middleware
│   ├── authMiddleware.js    (JWT verification)
│   ├── errorMiddleware.js   (Error handling)
│   └── loggerMiddleware.js  (Request logging)
├── models/              # Mongoose schemas
│   ├── User.js
│   └── Blog.js
├── routes/              # API routes
│   ├── authRoutes.js
│   └── blogRoutes.js
├── app.js               # Main server file
├── .env                 # Environment variables
└── package.json
```

## Installation 📦

```bash
cd backend
npm install
```

## Configuration ⚙️

Create a `.env` file (or update the existing one):

```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blogDB
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

## Running the Server 🚀

### Development (with auto-reload)
```bash
npm run dev
```

### Production
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints 📡

### Authentication

**Register**
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secure123",
  "confirmPassword": "secure123"
}

Response: { success: true, token: "...", user: {...} }
```

**Login**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secure123"
}

Response: { success: true, token: "...", user: {...} }
```

**Get Current User** (Protected)
```
GET /api/auth/me
Authorization: Bearer <token>
```

**Update Profile** (Protected)
```
PUT /api/auth/update
Authorization: Bearer <token>
Content-Type: application/json

{
  "username": "new_username",
  "bio": "I love blogging",
  "profilePicture": "https://..."
}
```

**Logout** (Protected)
```
POST /api/auth/logout
Authorization: Bearer <token>
```

### Blog Posts

**Get All Published Blogs** (Public)
```
GET /api/blogs?page=1&limit=10&tag=technology&featured=true
```

**Get Blog by ID** (Public)
```
GET /api/blogs/:id
```

**Get User's Blogs** (Public)
```
GET /api/blogs/user/:userId?page=1&limit=10
```

**Create Blog** (Protected)
```
POST /api/blogs
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My First Blog",
  "content": "This is the content of my blog post...",
  "description": "A short summary",
  "tags": "technology, nodejs, express",
  "featured": false
}

Response: { success: true, data: {...} }
```

**Update Blog** (Protected)
```
PUT /api/blogs/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content...",
  "status": "published"
}
```

**Delete Blog** (Protected)
```
DELETE /api/blogs/:id
Authorization: Bearer <token>
```

**Like/Unlike Blog** (Protected)
```
PUT /api/blogs/:id/like
Authorization: Bearer <token>
```

**Add Comment** (Protected)
```
POST /api/blogs/:id/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "text": "Great blog post!"
}
```

**Delete Comment** (Protected)
```
DELETE /api/blogs/:id/comments/:commentId
Authorization: Bearer <token>
```

## Authentication Flow 🔐

1. User registers → Password hashed with bcryptjs → JWT token generated
2. Token stored in client (localStorage/sessionStorage)
3. Protected endpoints require `Authorization: Bearer <token>` header
4. Middleware verifies token → Attaches user to request
5. Controller accesses `req.user` for authorization checks

## Error Handling ⚠️

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "details": ["Additional info if available"]
}
```

**Common errors**:
- `400` - Validation error
- `401` - Authentication required / Invalid token
- `403` - Unauthorized action
- `404` - Resource not found
- `500` - Server error

## Middleware Stack 🔗

1. **CORS** - Enable cross-origin requests
2. **JSON Parser** - Parse request bodies
3. **Logger** - Log all requests with timestamps
4. **Auth** - Verify JWT on protected routes
5. **Error Handler** - Catch and format errors

## Database Design 🗄️

**Users Collection**:
- username (unique, indexed)
- email (unique, indexed)
- password (hashed)
- userProfile { bio, profilePicture }
- timestamps

**Blogs Collection**:
- title, content, description
- author (ref to User)
- tags array
- featured, status (draft/published)
- views count
- likes array (user references)
- comments array (user, text, timestamp)
- timestamps
- text indexes on title and content

## Performance Optimizations ⚡

✅ Database indexes on frequently queried fields  
✅ Pagination for blog listings  
✅ Select false for sensitive fields (password)  
✅ Lean queries where data is read-only  
✅ Connection pooling via MongoDB  

## Security Features 🔒

✅ Password hashing with bcryptjs  
✅ JWT token-based authentication  
✅ CORS protection  
✅ Error messages don't expose internals  
✅ Authorization checks before modifications  
✅ Sensitive data filtering in logs  

## Testing with Postman 📲

1. Import the API endpoints into Postman
2. Set base URL: `http://localhost:5000`
3. Register a new account → Copy token
4. Use token in Authorization tab (Bearer token type)
5. Test CRUD operations
6. Check logs in terminal for request details

## Deployment 🌐

### Heroku
```bash
git init
git add .
git commit -m "Initial commit"
heroku create your-app-name
git push heroku main
heroku config:set MONGO_URI="your_mongodb_uri"
heroku logs --tail
```

### Railway / Render
1. Connect GitHub repository
2. Set environment variables in dashboard
3. Deploy automatically on push

### Docker (Optional)
```bash
docker build -t blog-api .
docker run -p 5000:5000 --env-file .env blog-api
```

## Contributing 🤝

Feel free to fork and submit PRs for improvements!

## License 📄

ISC

---

**Built by**: Navgurukul  
**Last Updated**: 2026-05-31
