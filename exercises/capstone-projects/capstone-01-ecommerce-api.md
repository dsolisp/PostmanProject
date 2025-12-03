# 🏆 Capstone Project 1: E-Commerce API Test Suite

## Overview
Build a comprehensive test suite for a simulated e-commerce API.

## Time Required
4-6 hours

---

## 🎯 Project Goals

Create a professional-grade test collection that:
- Tests complete user journey
- Validates business logic
- Includes positive and negative tests
- Is ready for CI/CD integration

---

## 📋 API Endpoints (Simulated)

We'll use JSONPlaceholder as our "e-commerce" API:

| Resource | Endpoint | E-Commerce Equivalent |
|----------|----------|----------------------|
| Users | /users | Customers |
| Posts | /posts | Products |
| Comments | /comments | Reviews |
| Albums | /albums | Categories |
| Photos | /photos | Product Images |

---

## 📁 Collection Structure

Create this folder structure:

```
E-Commerce API Tests
├── 🔐 Authentication
│   ├── Login Success
│   ├── Login Invalid Credentials
│   └── Token Validation
├── 👤 Customer Management
│   ├── List All Customers
│   ├── Get Customer by ID
│   ├── Create Customer
│   ├── Update Customer
│   └── Delete Customer
├── 📦 Product Catalog
│   ├── List All Products
│   ├── Get Product Details
│   ├── Search Products
│   ├── Filter by Category
│   └── Pagination Tests
├── 📝 Reviews
│   ├── Get Product Reviews
│   ├── Create Review
│   └── Delete Review
├── 🛒 Shopping Flow
│   ├── Browse Products
│   ├── View Product Details
│   ├── Add Review
│   └── Complete Flow
└── 🔥 Performance Tests
    ├── Response Time Check
    └── Concurrent Load
```

---

## 📋 Requirements

### 1. Authentication Tests (3 requests)
- [ ] Simulate login success
- [ ] Test invalid credentials
- [ ] Verify token usage

### 2. Customer Tests (5 requests)
Each must include:
- [ ] Status code validation
- [ ] Response body validation
- [ ] Data type checks

### 3. Product Tests (5 requests)
- [ ] List products with pagination
- [ ] Filter products
- [ ] Handle empty results
- [ ] Test invalid product ID

### 4. Review Tests (3 requests)
- [ ] Get reviews for product
- [ ] Create new review
- [ ] Verify review appears

### 5. End-to-End Flow (4+ requests)
Chain requests together:
1. Get customer
2. Browse products
3. Select product
4. Leave review

---

## 🔧 Technical Requirements

### Environment Variables
Create `e-commerce-env.json`:
```json
{
  "baseUrl": "https://jsonplaceholder.typicode.com",
  "customerId": "1",
  "productId": "1",
  "authToken": ""
}
```

### Collection Variables
- `lastCustomerId`
- `lastProductId`
- `lastReviewId`
- `testTimestamp`

### Test Assertions
Each request needs minimum:
- Status code check
- Response time check
- At least 2 body validations

---

## 📊 Deliverables

### 1. Collection File
`E-Commerce-API-Tests.postman_collection.json`

### 2. Environment File
`e-commerce-env.postman_environment.json`

### 3. Test Report
Run with Newman and generate HTML report.

### 4. Documentation
README with:
- How to run tests
- Test coverage
- Known issues

---

## ⭐ Grading Rubric

| Criteria | Points |
|----------|--------|
| Collection structure | 15 |
| Test coverage | 25 |
| Variable usage | 15 |
| Request chaining | 15 |
| Error handling | 15 |
| Documentation | 15 |
| **Total** | **100** |

---

## 💡 Tips

1. Start with happy path tests
2. Add negative tests after
3. Use pre-request scripts for setup
4. Log important values for debugging
5. Keep tests independent when possible

---

## 🚀 Extension Challenges

If you complete early:
- Add data-driven tests with CSV
- Create mock server
- Add schema validation
- Set up GitHub Actions

---

## ➡️ Next Capstone
[Capstone 2: GraphQL API Testing](./capstone-02-graphql.md)

