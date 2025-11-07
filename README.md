# GharTak Backend API

Node.js/Express backend for the GharTak hyperlocal grocery delivery platform.

## Features

- 🔐 **Authentication** - JWT-based login/signup with bcrypt password hashing
- 🛒 **Order Management** - Create, track, and manage orders
- 💳 **Payment Processing** - Razorpay integration with COD support
- 🤖 **AI Features** - OpenAI-powered chat, recommendations, and analytics
- 🏪 **Vendor Management** - Vendor and product APIs
- 🔒 **Security** - Helmet, CORS, input validation
- ✅ **Validation** - Express-validator for request validation

## Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Payment**: Razorpay
- **AI**: OpenAI GPT-3.5 Turbo
- **Validation**: express-validator
- **Security**: Helmet, CORS

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn
- Razorpay account (for payments)
- OpenAI API key (for AI features)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your credentials.

3. **Start the server**:
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

4. **Check health**:
   ```bash
   curl http://localhost:5000/health
   ```

## API Endpoints

### Health Check
- `GET /health` - Server health status

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PATCH /api/auth/profile` - Update profile (protected)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:orderId` - Get order details
- `GET /api/orders` - Get all orders (with filters)
- `PATCH /api/orders/:orderId` - Update order status

### Payments
- `POST /api/payment/create-razorpay-order` - Create Razorpay order
- `POST /api/payment/verify-razorpay` - Verify Razorpay payment
- `POST /api/payment/confirm-cod` - Confirm COD order
- `GET /api/payment/stats` - Payment statistics

### AI Features
- `GET /api/ai/recommendations` - Get product recommendations
- `GET /api/ai/vendor-insights/:vendorId` - Vendor analytics
- `GET /api/ai/demand-prediction/:vendorId` - 7-day demand forecast
- `POST /api/ai/chat` - AI chat assistant

### Vendors
- `GET /api/vendors` - Get all vendors
- `GET /api/vendors/:vendorId` - Get vendor details
- `GET /api/vendors/:vendorId/products` - Get vendor products

## Project Structure

```
ghartak-backend/
├── src/
│   ├── controllers/        # Route handlers
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   ├── aiController.js
│   │   └── vendorController.js
│   ├── routes/            # Route definitions
│   │   ├── orderRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── aiRoutes.js
│   │   └── vendorRoutes.js
│   ├── middleware/        # Custom middleware
│   │   └── errorHandler.js
│   └── server.js          # Express app setup
├── .env.example           # Environment template
├── .gitignore
├── package.json
└── README.md
```

## Data Storage

Currently uses **in-memory storage** (Map objects). For production, replace with MongoDB, PostgreSQL, or Supabase.

## Development

```bash
npm run dev
```

Use `git` for version control. Do not commit secrets. Add env vars to `.env` (already gitignored).

## Deployment

Set `NODE_ENV=production` and configure a real database before deploying.

---

**Version**: 1.0.0  
**Status**: 🟢 Ready
