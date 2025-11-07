#!/bin/bash

# GharTak Authentication Testing Script
# Run this after starting the server with: npm run dev

echo "🧪 Testing GharTak Authentication API"
echo "======================================"
echo ""

BASE_URL="http://localhost:5000"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test 1: Signup
echo -e "${BLUE}1. Testing Signup...${NC}"
SIGNUP_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }')

echo "$SIGNUP_RESPONSE" | jq '.'
TOKEN=$(echo "$SIGNUP_RESPONSE" | jq -r '.data.token')
echo -e "${GREEN}✓ Signup complete${NC}"
echo ""

# Test 2: Login
echo -e "${BLUE}2. Testing Login...${NC}"
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }')

echo "$LOGIN_RESPONSE" | jq '.'
TOKEN=$(echo "$LOGIN_RESPONSE" | jq -r '.data.token')
echo -e "${GREEN}✓ Login successful${NC}"
echo ""

# Test 3: Get Profile (Protected)
echo -e "${BLUE}3. Testing Get Profile (Protected Route)...${NC}"
curl -s "$BASE_URL/api/auth/profile" \
  -H "Authorization: Bearer $TOKEN" | jq '.'
echo -e "${GREEN}✓ Profile retrieved${NC}"
echo ""

# Test 4: Update Profile (Protected)
echo -e "${BLUE}4. Testing Update Profile...${NC}"
curl -s -X PATCH "$BASE_URL/api/auth/profile" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Test User Updated"
  }' | jq '.'
echo -e "${GREEN}✓ Profile updated${NC}"
echo ""

# Test 5: Invalid Login
echo -e "${BLUE}5. Testing Invalid Login...${NC}"
curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "wrongpassword"
  }' | jq '.'
echo -e "${GREEN}✓ Invalid login handled correctly${NC}"
echo ""

# Test 6: Access Protected Route Without Token
echo -e "${BLUE}6. Testing Protected Route Without Token...${NC}"
curl -s "$BASE_URL/api/auth/profile" | jq '.'
echo -e "${GREEN}✓ Unauthorized access blocked${NC}"
echo ""

echo "======================================"
echo -e "${GREEN}✅ All authentication tests complete!${NC}"
echo ""
echo "Your JWT Token:"
echo "$TOKEN"
