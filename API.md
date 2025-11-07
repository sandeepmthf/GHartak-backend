# API Documentation

Complete API reference for GharTak Backend.

**Base URL**: `http://localhost:5000`

---

## Health Check

### GET /health
Check server status.

**Response:**
```json
{
  "status": "ok",
  "message": "GharTak API is running",
  "timestamp": "2025-11-07T08:45:00.000Z"
}
```

---

## Orders

### POST /api/orders
Create a new order.

**Request Body:**
```json
{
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
  "deliveryAddress": "123 Main St, City",
  "customerName": "John Doe",
  "customerPhone": "9876543210",
  "customerEmail": "john@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "id": "ORD-1699363200000-abc123",
    "vendorId": "1",
    "items": [...],
    "total": 80,
    "status": "pending",
    "paymentStatus": "pending",
    "createdAt": "2025-11-07T08:45:00.000Z"
  }
}
```

### GET /api/orders/:orderId
Get order details.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "ORD-1699363200000-abc123",
    "vendorId": "1",
    "status": "pending",
    ...
  }
}
```

### GET /api/orders
Get all orders with optional filters.

**Query Parameters:**
- `vendorId` - Filter by vendor
- `status` - Filter by status (pending, confirmed, preparing, out_for_delivery, delivered, cancelled)
- `customerPhone` - Filter by customer phone

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

### PATCH /api/orders/:orderId
Update order status.

**Request Body:**
```json
{
  "status": "confirmed"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order status updated successfully",
  "data": {...}
}
```

---

## Payments

### POST /api/payment/create-razorpay-order
Create a Razorpay order for online payment.

**Request Body:**
```json
{
  "amount": 80,
  "orderId": "ORD-1699363200000-abc123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "order_razorpay123",
    "amount": 8000,
    "currency": "INR",
    "orderId": "ORD-1699363200000-abc123"
  }
}
```

### POST /api/payment/verify-razorpay
Verify Razorpay payment signature.

**Request Body:**
```json
{
  "razorpay_order_id": "order_razorpay123",
  "razorpay_payment_id": "pay_razorpay456",
  "razorpay_signature": "signature_hash"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Payment verified successfully",
  "data": {
    "orderId": "ORD-1699363200000-abc123",
    "paymentId": "pay_razorpay456"
  }
}
```

### POST /api/payment/confirm-cod
Confirm Cash on Delivery order.

**Request Body:**
```json
{
  "orderId": "ORD-1699363200000-abc123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "COD order confirmed",
  "data": {
    "paymentId": "COD-1699363200000-xyz789",
    "orderId": "ORD-1699363200000-abc123",
    "method": "COD"
  }
}
```

### GET /api/payment/stats
Get payment statistics.

**Response:**
```json
{
  "success": true,
  "data": {
    "totalPayments": 10,
    "verifiedPayments": 7,
    "codPayments": 3,
    "totalRevenue": 1500
  }
}
```

---

## AI Features

### GET /api/ai/recommendations
Get product recommendations.

**Query Parameters:**
- `userId` - User ID (optional)
- `location` - Location (optional)

**Response:**
```json
{
  "success": true,
  "data": {
    "recommendations": [
      {
        "id": "p1",
        "name": "Fresh Tomatoes",
        "category": "Vegetables",
        "price": 40,
        "popularity": 95,
        "reason": "Popular in your area"
      }
    ],
    "algorithmUsed": "popularity-based",
    "location": "default"
  }
}
```

### GET /api/ai/vendor-insights/:vendorId
Get vendor analytics and insights.

**Response:**
```json
{
  "success": true,
  "data": {
    "vendorId": "1",
    "summary": {
      "totalOrders": 25,
      "totalRevenue": 5000,
      "averageOrderValue": 200,
      "totalProducts": 6
    },
    "topProducts": [
      {
        "productId": "p1",
        "productName": "Fresh Tomatoes",
        "totalQuantity": 50,
        "totalRevenue": 2000,
        "orderCount": 20
      }
    ],
    "recentTrend": "growing",
    "generatedAt": "2025-11-07T08:45:00.000Z"
  }
}
```

### GET /api/ai/demand-prediction/:vendorId
Get 7-day demand prediction for vendor.

**Response:**
```json
{
  "success": true,
  "data": {
    "vendorId": "1",
    "predictions": [
      {
        "date": "2025-11-08",
        "predictedOrders": 5,
        "predictedRevenue": 1000,
        "confidence": "medium"
      }
    ],
    "historicalAverage": {
      "dailyOrders": "3.57",
      "orderValue": "200.00"
    },
    "algorithmUsed": "simple-moving-average",
    "generatedAt": "2025-11-07T08:45:00.000Z"
  }
}
```

### POST /api/ai/chat
Chat with AI assistant.

**Request Body:**
```json
{
  "message": "Show me fresh vegetables",
  "conversationHistory": []
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "response": "I can help you find fresh vegetables! We have several vendors offering fresh produce...",
    "conversationHistory": [
      {
        "role": "user",
        "content": "Show me fresh vegetables"
      },
      {
        "role": "assistant",
        "content": "I can help you find fresh vegetables! We have several vendors..."
      }
    ]
  }
}
```

---

## Vendors

### GET /api/vendors
Get all vendors.

**Query Parameters:**
- `category` - Filter by category (optional)
- `location` - Filter by location (optional)

**Response:**
```json
{
  "success": true,
  "count": 4,
  "data": [
    {
      "id": "1",
      "name": "Fresh Veggie Corner",
      "category": "Vegetables",
      "rating": 4.5,
      "distance": "0.5 km",
      "image": "https://...",
      "tags": ["Fresh", "Organic", "Vegetables"],
      "deliveryTime": "30-45 min",
      "minOrder": 50
    }
  ]
}
```

### GET /api/vendors/:vendorId
Get vendor details.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Fresh Veggie Corner",
    "category": "Vegetables",
    ...
  }
}
```

### GET /api/vendors/:vendorId/products
Get vendor products.

**Response:**
```json
{
  "success": true,
  "vendor": {
    "id": "1",
    "name": "Fresh Veggie Corner"
  },
  "count": 3,
  "data": [
    {
      "id": "p1",
      "vendorId": "1",
      "name": "Fresh Tomatoes",
      "category": "Vegetables",
      "price": 40,
      "unit": "kg",
      "image": "https://...",
      "inStock": true
    }
  ]
}
```

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "error": {
    "message": "Error description",
    "stack": "..." // Only in development
  }
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

---

## Testing with cURL

```bash
# Get vendors
curl http://localhost:5000/api/vendors

# Create order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"vendorId":"1","items":[...],"total":80,...}'

# Get recommendations
curl http://localhost:5000/api/ai/recommendations?location=Delhi

# Chat with AI
curl -X POST http://localhost:5000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello","conversationHistory":[]}'
```

---

**Version**: 1.0.0  
**Last Updated**: November 7, 2025
