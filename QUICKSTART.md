# 🚀 Quick Start Guide

Get the GharTak backend running in 5 minutes!

## 1. Install Dependencies

```bash
npm install
```

## 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and add:
- Your Razorpay keys (for payment features)
- Your OpenAI API key (for AI chat)

**Minimal .env for testing without external services:**
```env
PORT=5000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

## 3. Start Server

```bash
npm run dev
```

Server will start at `http://localhost:5000`

## 4. Test API

### Health Check
```bash
curl http://localhost:5000/health
```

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

### Get All Vendors
```bash
curl http://localhost:5000/api/vendors
```

### Create an Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "vendorId": "1",
    "items": [
      {
        "product": {
          "id": "p1",
          "name": "Fresh Tomatoes",
          "price": 40
        },
        "quantity": 2
      }
    ],
    "total": 80,
    "deliveryAddress": "123 Main St",
    "customerName": "John Doe",
    "customerPhone": "9876543210"
  }'
```

### Get Product Recommendations
```bash
curl http://localhost:5000/api/ai/recommendations
```

## 5. Connect Frontend

Update your frontend's API base URL to:
```
http://localhost:5000/api
```

## Features That Work Without API Keys

✅ Order management  
✅ Vendor listings  
✅ Product catalogs  
✅ COD payments  
✅ Basic recommendations  
✅ Vendor insights  

## Features That Need API Keys

🔑 **Razorpay** (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET)
- Online payment processing
- Payment verification

🔑 **OpenAI** (OPENAI_API_KEY)
- AI chat assistant

## Troubleshooting

**Port already in use?**
```bash
# Change port in .env
PORT=5001
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. ✅ Test all API endpoints
2. 🗄️ Set up a real database (MongoDB/PostgreSQL)
3. 🔐 Add authentication (JWT)
4. 🚀 Deploy to production

---

**Need Help?** Check the [full README](README.md) for detailed documentation.
