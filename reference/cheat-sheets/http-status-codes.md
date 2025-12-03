# 📋 HTTP Status Codes Cheat Sheet

## Complete Reference Guide

---

## ✅ 2xx Success

| Code | Name | Meaning | Common Use |
|------|------|---------|------------|
| **200** | OK | Request succeeded | GET, PUT, PATCH, DELETE |
| **201** | Created | Resource created | POST success |
| **202** | Accepted | Processing (async) | Background jobs |
| **204** | No Content | Success, no body | DELETE, PUT |

---

## 🔄 3xx Redirection

| Code | Name | Meaning | Common Use |
|------|------|---------|------------|
| **301** | Moved Permanently | New URL forever | URL changes |
| **302** | Found | Temporary redirect | Login flows |
| **304** | Not Modified | Use cached version | Caching |
| **307** | Temporary Redirect | Keep method | POST redirects |
| **308** | Permanent Redirect | Keep method | API migrations |

---

## ❌ 4xx Client Errors

| Code | Name | Meaning | Common Use |
|------|------|---------|------------|
| **400** | Bad Request | Invalid syntax | Malformed JSON |
| **401** | Unauthorized | Not authenticated | Missing token |
| **403** | Forbidden | No permission | Insufficient rights |
| **404** | Not Found | Resource missing | Wrong URL |
| **405** | Method Not Allowed | Wrong method | POST on GET-only |
| **406** | Not Acceptable | Can't produce requested format | Content negotiation |
| **408** | Request Timeout | Client too slow | Slow clients |
| **409** | Conflict | State conflict | Duplicate create |
| **410** | Gone | Permanently removed | Deprecated resources |
| **415** | Unsupported Media Type | Wrong content-type | Missing headers |
| **422** | Unprocessable Entity | Invalid data | Validation errors |
| **429** | Too Many Requests | Rate limited | Throttling |

---

## 💥 5xx Server Errors

| Code | Name | Meaning | Common Use |
|------|------|---------|------------|
| **500** | Internal Server Error | Generic error | Bugs, crashes |
| **501** | Not Implemented | Not supported | Future features |
| **502** | Bad Gateway | Upstream error | Proxy issues |
| **503** | Service Unavailable | Temporarily down | Maintenance |
| **504** | Gateway Timeout | Upstream timeout | Slow backends |

---

## 🔍 Testing Checklist

### Always Test These:
- [ ] **200** - Happy path
- [ ] **201** - Create operations
- [ ] **400** - Invalid input
- [ ] **401** - Without auth
- [ ] **403** - Wrong permissions
- [ ] **404** - Invalid IDs
- [ ] **500** - Edge cases

---

## 💡 Quick Decision Guide

```
Is request valid syntax?
  NO  → 400 Bad Request
  YES ↓

Is user authenticated?
  NO  → 401 Unauthorized
  YES ↓

Does user have permission?
  NO  → 403 Forbidden
  YES ↓

Does resource exist?
  NO  → 404 Not Found
  YES ↓

Is request method allowed?
  NO  → 405 Method Not Allowed
  YES ↓

Is data valid?
  NO  → 422 Unprocessable Entity
  YES ↓

Is rate limit exceeded?
  YES → 429 Too Many Requests
  NO  ↓

Server processes OK?
  NO  → 500 Internal Server Error
  YES → 200/201/204 Success!
```

---

## 📝 Test Script Examples

```javascript
// Test for success
pm.test("Success", () => {
    pm.expect(pm.response.code).to.be.oneOf([200, 201]);
});

// Test for client error
pm.test("Client error", () => {
    pm.expect(pm.response.code).to.be.within(400, 499);
});

// Test for specific error
pm.test("Not found", () => {
    pm.response.to.have.status(404);
});
```

