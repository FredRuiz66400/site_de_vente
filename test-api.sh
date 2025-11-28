#!/bin/bash

echo "==================================="
echo "LuxeShop API - Tests"
echo "==================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Wait for services to be ready
echo -e "${YELLOW}Waiting for services to be ready...${NC}"
sleep 5

# Test 1: Get all products
echo -e "\n${YELLOW}Test 1: GET all products${NC}"
response=$(curl -s http://localhost/api/products/read.php)
if echo "$response" | grep -q '"success":true'; then
    echo -e "${GREEN}✓ Success${NC}"
    echo "$response" | python3 -m json.tool | head -30
else
    echo -e "${RED}✗ Failed${NC}"
    echo "$response"
fi

# Test 2: Get single product
echo -e "\n${YELLOW}Test 2: GET product ID 1${NC}"
response=$(curl -s "http://localhost/api/products/read.php?id=1")
if echo "$response" | grep -q '"success":true'; then
    echo -e "${GREEN}✓ Success${NC}"
    echo "$response" | python3 -m json.tool
else
    echo -e "${RED}✗ Failed${NC}"
    echo "$response"
fi

# Test 3: Get products by category
echo -e "\n${YELLOW}Test 3: GET products by category (electronics)${NC}"
response=$(curl -s "http://localhost/api/products/read.php?category=electronics")
if echo "$response" | grep -q '"success":true'; then
    echo -e "${GREEN}✓ Success${NC}"
    echo "$response" | python3 -m json.tool | head -20
else
    echo -e "${RED}✗ Failed${NC}"
    echo "$response"
fi

# Test 4: Register new user
echo -e "\n${YELLOW}Test 4: POST register new user${NC}"
response=$(curl -s -X POST http://localhost/api/users/register.php \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "testpass123"
  }')
if echo "$response" | grep -q '"success":true'; then
    echo -e "${GREEN}✓ Success${NC}"
    echo "$response" | python3 -m json.tool
else
    echo -e "${YELLOW}⚠ User might already exist${NC}"
    echo "$response" | python3 -m json.tool
fi

# Test 5: Login user
echo -e "\n${YELLOW}Test 5: POST login user${NC}"
response=$(curl -s -X POST http://localhost/api/users/login.php \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@luxeshop.fr",
    "password": "password123"
  }')
if echo "$response" | grep -q '"success":true'; then
    echo -e "${GREEN}✓ Success${NC}"
    echo "$response" | python3 -m json.tool
else
    echo -e "${RED}✗ Failed${NC}"
    echo "$response" | python3 -m json.tool
fi

# Test 6: Create order
echo -e "\n${YELLOW}Test 6: POST create order${NC}"
response=$(curl -s -X POST http://localhost/api/orders/create.php \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Test Customer",
    "customer_email": "customer@example.com",
    "customer_phone": "+33 6 12 34 56 78",
    "total": 428.00,
    "items": [
      {
        "product_id": 1,
        "quantity": 1,
        "price": 249.00
      },
      {
        "product_id": 2,
        "quantity": 1,
        "price": 179.00
      }
    ]
  }')
if echo "$response" | grep -q '"success":true'; then
    echo -e "${GREEN}✓ Success${NC}"
    echo "$response" | python3 -m json.tool
else
    echo -e "${RED}✗ Failed${NC}"
    echo "$response" | python3 -m json.tool
fi

echo -e "\n==================================="
echo -e "${GREEN}Tests completed!${NC}"
echo "==================================="
echo ""
echo "Access points:"
echo "  - Website: http://localhost"
echo "  - phpMyAdmin: http://localhost:8080"
echo "  - MySQL: localhost:3306"
echo ""
