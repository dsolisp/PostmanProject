# 📚 Lesson 4: HTTP Status Codes

## Learning Objectives
- Understand status code categories
- Know the most common codes
- Interpret error responses
- Debug based on status codes

---

## 🎯 Status Code Categories

| Range | Category | Meaning |
|-------|----------|---------|
| 1xx | Informational | Request received, continuing |
| 2xx | Success | Request successful |
| 3xx | Redirection | Further action needed |
| 4xx | Client Error | Your fault |
| 5xx | Server Error | Their fault |

---

## ✅ 2xx Success Codes

### 200 OK
Most common success code.
```
GET /users/123 → 200 OK
PUT /users/123 → 200 OK (with updated data)
DELETE /users/123 → 200 OK (sometimes)
```

### 201 Created
New resource created successfully.
```
POST /users → 201 Created
Location: /users/124
```

### 204 No Content
Success, but no content to return.
```
DELETE /users/123 → 204 No Content
```

### 202 Accepted
Request accepted for processing (async).
```
POST /reports/generate → 202 Accepted
{
  "status": "processing",
  "checkAt": "/reports/123/status"
}
```

---

## 🔄 3xx Redirection Codes

### 301 Moved Permanently
Resource moved to new URL forever.
```
GET /old-url → 301
Location: /new-url
```

### 302 Found (Temporary Redirect)
Resource temporarily at different URL.

### 304 Not Modified
Cached version is still valid.
```
GET /users (with If-None-Match header)
→ 304 Not Modified (use your cache!)
```

---

## ❌ 4xx Client Errors

### 400 Bad Request
Your request is malformed.
```json
POST /users
Body: {invalid json}

Response: 400 Bad Request
{
  "error": "Invalid JSON in request body"
}
```

### 401 Unauthorized
Authentication required (or failed).
```
GET /admin/dashboard
→ 401 Unauthorized
{
  "error": "Authentication required"
}
```

### 403 Forbidden
Authenticated, but not allowed.
```
DELETE /users/1 (as regular user)
→ 403 Forbidden
{
  "error": "Admin access required"
}
```

### 404 Not Found
Resource doesn't exist.
```
GET /users/99999
→ 404 Not Found
```

### 405 Method Not Allowed
HTTP method not supported.
```
DELETE /posts (collection delete not allowed)
→ 405 Method Not Allowed
```

### 409 Conflict
Resource state conflict.
```
POST /users
{email: "existing@email.com"}
→ 409 Conflict
{
  "error": "Email already exists"
}
```

### 422 Unprocessable Entity
Valid syntax, invalid data.
```
POST /users
{email: "not-an-email"}
→ 422 Unprocessable Entity
{
  "errors": {"email": "Invalid email format"}
}
```

### 429 Too Many Requests
Rate limit exceeded.
```
→ 429 Too Many Requests
Retry-After: 60
```

---

## 💥 5xx Server Errors

### 500 Internal Server Error
Generic server error.
```
"Something went wrong on our end"
```

### 502 Bad Gateway
Upstream server error.

### 503 Service Unavailable
Server temporarily down.
```
Retry-After: 300
```

### 504 Gateway Timeout
Upstream server timeout.

---

## 🧪 Testing Status Codes

```javascript
// In Postman Tests tab:

// Exact status
pm.test('Status is 200', () => {
    pm.response.to.have.status(200);
});

// Success range
pm.test('Success', () => {
    pm.expect(pm.response.code).to.be.within(200, 299);
});

// One of multiple
pm.test('Created or OK', () => {
    pm.expect(pm.response.code).to.be.oneOf([200, 201]);
});

// Not error
pm.test('No client error', () => {
    pm.expect(pm.response.code).to.be.below(400);
});
```

---

## 📊 Quick Reference Card

| Code | Name | When Used |
|------|------|-----------|
| 200 | OK | General success |
| 201 | Created | POST success |
| 204 | No Content | DELETE success |
| 400 | Bad Request | Invalid syntax |
| 401 | Unauthorized | Need to login |
| 403 | Forbidden | No permission |
| 404 | Not Found | Doesn't exist |
| 500 | Server Error | Server broke |

---

## ➡️ Next Module
[Module 02: Testing Fundamentals](../module-02-http-deep-dive/README.md)

