# 💼 API Testing Interview Questions

## Prepare for Technical Interviews

This guide covers commonly asked interview questions for API testing positions.

---

## 🟢 Entry Level Questions

### 1. What is an API?
**Expected Answer:**
> An API (Application Programming Interface) is a set of protocols and tools that allows different software applications to communicate with each other. It defines how requests should be made and what responses to expect.

### 2. What is REST?
**Expected Answer:**
> REST (Representational State Transfer) is an architectural style for designing networked applications. It uses standard HTTP methods and is stateless, meaning each request contains all information needed to process it.

### 3. Explain HTTP methods.
**Expected Answer:**
> - GET: Retrieve data
> - POST: Create new resource
> - PUT: Update entire resource
> - PATCH: Partial update
> - DELETE: Remove resource

### 4. What are status code categories?
**Expected Answer:**
> - 1xx: Informational
> - 2xx: Success
> - 3xx: Redirection
> - 4xx: Client errors
> - 5xx: Server errors

### 5. What is JSON?
**Expected Answer:**
> JSON (JavaScript Object Notation) is a lightweight data format for storing and transporting data. It's easy to read and commonly used in API responses.

---

## 🟡 Intermediate Level Questions

### 6. Difference between PUT and PATCH?
**Expected Answer:**
> PUT replaces the entire resource with the new data provided. PATCH only updates the specific fields provided, leaving other fields unchanged.

### 7. What is idempotency?
**Expected Answer:**
> An operation is idempotent if performing it multiple times produces the same result. GET, PUT, DELETE are idempotent. POST is not - each call creates a new resource.

### 8. How do you test authentication?
**Expected Answer:**
> - Test with valid credentials → expect success
> - Test with invalid credentials → expect 401
> - Test with no credentials → expect 401
> - Test with expired tokens → expect 401
> - Test accessing forbidden resources → expect 403

### 9. Explain request chaining.
**Expected Answer:**
> Request chaining is when the output of one request becomes input for another. For example, creating a user, then using the returned ID to get that user's details.

### 10. What is data-driven testing?
**Expected Answer:**
> Running the same test with multiple data sets from external files (CSV/JSON). This allows testing many scenarios without duplicating test code.

---

## 🔴 Senior Level Questions

### 11. Describe your API test strategy.
**Expected Answer:**
> - **Unit tests**: Individual endpoint validation
> - **Integration tests**: Multiple endpoints working together
> - **Contract tests**: API meets specification
> - **Performance tests**: Response times, load handling
> - **Security tests**: Authentication, injection attacks
> - **Negative tests**: Error handling

### 12. How do you handle test data?
**Expected Answer:**
> - Use test-specific databases
> - Create data in setup, clean in teardown
> - Use factories for dynamic data
> - Consider data isolation between tests
> - Avoid production data in tests

### 13. Explain API versioning strategies.
**Expected Answer:**
> - **URL path**: `/api/v1/users`
> - **Query parameter**: `/api/users?version=1`
> - **Header**: `Accept: application/vnd.api.v1+json`
> - Each has trade-offs in cacheability and clarity

### 14. How do you test rate limiting?
**Expected Answer:**
> - Send requests until limit hit
> - Verify 429 status returned
> - Check Retry-After header
> - Verify rate resets after window
> - Test different endpoints have correct limits

### 15. Describe CI/CD integration for API tests.
**Expected Answer:**
> - Export Postman collections to JSON
> - Use Newman to run collections in pipeline
> - Configure environments for different stages
> - Generate reports (JUnit for CI, HTML for humans)
> - Fail build on test failures
> - Include in PR checks

---

## 🎯 Scenario-Based Questions

### 16. API returns 500 error intermittently. How do you debug?
**Expected Answer:**
> 1. Check if error is reproducible
> 2. Review server logs
> 3. Check request patterns (load? specific data?)
> 4. Test different environments
> 5. Add more detailed logging
> 6. Check for race conditions

### 17. How would you test a payment API?
**Expected Answer:**
> - Use sandbox/test environment
> - Test successful payments
> - Test declined cards
> - Test invalid card numbers
> - Test refunds
> - Verify idempotency keys
> - Check webhook callbacks
> - Never use real card numbers in tests

### 18. New API has no documentation. Approach?
**Expected Answer:**
> 1. Explore with exploratory testing
> 2. Use Postman to discover endpoints
> 3. Check response schemas
> 4. Document as you discover
> 5. Talk to developers
> 6. Create OpenAPI spec

---

## 💡 Behavioral Questions

### 19. Describe a challenging API bug you found.
*Prepare a STAR response (Situation, Task, Action, Result)*

### 20. How do you stay updated with API testing?
**Good answers include:**
> - Following Postman blog
> - API community forums
> - Practicing with public APIs
> - Taking certifications
> - Building personal projects

