# Authentication API

Complete guide for user authentication with JWT tokens.

## Overview

The authentication system provides:
- ✅ User signup with name, email, and password
- ✅ User login with JWT token generation
- ✅ Password hashing with bcrypt
- ✅ Protected routes with JWT middleware
- ✅ Profile management

**Base URL**: `http://localhost:5000/api/auth`

---

## Endpoints

### 1. Signup (Register)

**POST** `/api/auth/signup`

Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Validation Rules:**
- `name`: Required, non-empty string
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "USER-1699363200000-abc123",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2025-11-07T08:45:00.000Z",
      "updatedAt": "2025-11-07T08:45:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (400):**
```json
{
  "error": {
    "message": "Email already registered"
  }
}
```

---

### 2. Login

**POST** `/api/auth/login`

Authenticate user and get JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Validation Rules:**
- `email`: Required, valid email format
- `password`: Required

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "USER-1699363200000-abc123",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2025-11-07T08:45:00.000Z",
      "updatedAt": "2025-11-07T08:45:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (401):**
```json
{
  "error": {
    "message": "Invalid email or password"
  }
}
```

---

### 3. Get Profile (Protected)

**GET** `/api/auth/profile`

Get current user's profile. Requires authentication.

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "USER-1699363200000-abc123",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2025-11-07T08:45:00.000Z",
    "updatedAt": "2025-11-07T08:45:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "error": {
    "message": "No token provided. Authentication required."
  }
}
```

---

### 4. Update Profile (Protected)

**PATCH** `/api/auth/profile`

Update user profile. Requires authentication.

**Headers:**
```
Authorization: Bearer <your_jwt_token>
```

**Request Body:**
```json
{
  "name": "John Updated",
  "email": "john.new@example.com"
}
```

**Note:** All fields are optional. Only send fields you want to update.

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "id": "USER-1699363200000-abc123",
    "name": "John Updated",
    "email": "john.new@example.com",
    "createdAt": "2025-11-07T08:45:00.000Z",
    "updatedAt": "2025-11-07T09:00:00.000Z"
  }
}
```

---

## JWT Token

### Token Structure
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJVU0VSLTEyMzQiLCJpYXQiOjE2OTkzNjMyMDAsImV4cCI6MTY5OTk2ODAwMH0.signature
```

### Token Payload
```json
{
  "userId": "USER-1699363200000-abc123",
  "iat": 1699363200,
  "exp": 1699968000
}
```

### Token Expiration
- **Validity**: 7 days from issuance
- After expiration, user must login again

### Using Token in Requests
Add to Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```

---

## Testing with cURL

### Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Profile
```bash
curl http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Update Profile
```bash
curl -X PATCH http://localhost:5000/api/auth/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "John Updated"
  }'
```

---

## Frontend Integration

### React Example

```javascript
// 1. Signup
const signup = async (name, email, password) => {
  const response = await fetch('http://localhost:5000/api/auth/signup', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password }),
  });
  
  const data = await response.json();
  
  if (data.success) {
    // Store token
    localStorage.setItem('token', data.data.token);
    localStorage.setItem('user', JSON.stringify(data.data.user));
  }
  
  return data;
};

// 2. Login
const login = async (email, password) => {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });
  
  const data = await response.json();
  
  if (data.success) {
    localStorage.setItem('token', data.data.token);
    localStorage.setItem('user', JSON.stringify(data.data.user));
  }
  
  return data;
};

// 3. Get Profile (Protected)
const getProfile = async () => {
  const token = localStorage.getItem('token');
  
  const response = await fetch('http://localhost:5000/api/auth/profile', {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  
  return await response.json();
};

// 4. Logout (Client-side)
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
```

---

## Security Features

### Password Hashing
- Uses **bcrypt** with salt rounds: 10
- Passwords are never stored in plain text
- One-way encryption (cannot be decrypted)

### JWT Security
- Tokens are signed with `JWT_SECRET` from `.env`
- Contains only user ID (no sensitive data)
- 7-day expiration for security
- Must be sent in Authorization header

### Best Practices
1. ✅ Always use HTTPS in production
2. ✅ Never expose JWT_SECRET
3. ✅ Store tokens securely (localStorage/httpOnly cookies)
4. ✅ Validate token on every protected request
5. ✅ Implement token refresh for better UX
6. ✅ Add rate limiting to prevent brute force

---

## Error Codes

| Status | Message | Description |
|--------|---------|-------------|
| 200 | Login successful | User authenticated |
| 201 | User registered successfully | New user created |
| 400 | Email already registered | Duplicate email |
| 400 | Validation error | Invalid input data |
| 401 | Invalid email or password | Wrong credentials |
| 401 | No token provided | Missing auth header |
| 401 | Invalid token | Token is malformed |
| 401 | Token expired | Need to re-login |
| 404 | User not found | User doesn't exist |

---

## Database Migration

Currently uses **in-memory storage**. For production:

### MongoDB Example
```javascript
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);
```

### PostgreSQL Example
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## Future Enhancements

- [ ] Email verification
- [ ] Password reset via email
- [ ] Refresh tokens
- [ ] OAuth (Google, Facebook)
- [ ] Two-factor authentication (2FA)
- [ ] Rate limiting
- [ ] Account deletion
- [ ] Role-based access control (RBAC)

---

**Version**: 1.0.0  
**Last Updated**: November 7, 2025  
**Status**: 🟢 Ready
