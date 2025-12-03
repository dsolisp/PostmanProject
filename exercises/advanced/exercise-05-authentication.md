# 🎯 Exercise 5: Authentication Testing

## Objective
Test APIs with various authentication methods.

## Time Required
60-75 minutes

---

## 📋 Part 1: No Authentication

### Task 1.1: Public API Access

Test a public endpoint:
- **URL:** `https://api.github.com/zen`
- **Method:** GET

**Questions:**
- [ ] What status code do you get?
- [ ] Are there any rate limit headers?

---

## 📋 Part 2: Basic Authentication

### Task 2.1: Test Basic Auth

**URL:** `https://httpbin.org/basic-auth/testuser/testpass`

**Setup in Postman:**
1. Go to "Authorization" tab
2. Select "Basic Auth"
3. Username: `testuser`
4. Password: `testpass`

**Write tests:**
```javascript
pm.test("Auth successful", () => {
    pm.response.to.have.status(200);
});

pm.test("Authenticated as testuser", () => {
    const data = pm.response.json();
    pm.expect(data.authenticated).to.be.true;
    pm.expect(data.user).to.equal("testuser");
});
```

### Task 2.2: Test Failed Auth

Try wrong credentials:
- Username: `wrong`
- Password: `wrong`

**Expected:** 401 Unauthorized

---

## 📋 Part 3: Bearer Token

### Task 3.1: Using Bearer Tokens

**URL:** `https://httpbin.org/bearer`

**Setup:**
1. Authorization tab → Bearer Token
2. Token: `my-secret-token-123`

**Verify the token was sent:**
```javascript
// httpbin echoes back what it received
pm.test("Bearer token sent", () => {
    const data = pm.response.json();
    pm.expect(data.authenticated).to.be.true;
});
```

---

## 📋 Part 4: API Key

### Task 4.1: API Key in Header

**URL:** `https://httpbin.org/headers`

**Add custom header:**
- Key: `X-API-Key`
- Value: `demo-key-12345`

**Verify:**
```javascript
pm.test("API key sent", () => {
    const headers = pm.response.json().headers;
    pm.expect(headers["X-Api-Key"]).to.equal("demo-key-12345");
});
```

### Task 4.2: API Key in Query String

**URL:** `https://httpbin.org/get?api_key=demo-key-12345`

Check the response to verify the key was sent.

---

## 📋 Part 5: Token Management

### Task 5.1: Save Token to Variable

Simulate getting a token and saving it:

```javascript
// In Pre-request Script:
// Simulate token received from login
const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiam9obiJ9.abc";
pm.collectionVariables.set("authToken", mockToken);

// Now use {{authToken}} in Authorization
```

### Task 5.2: Token Refresh Pattern

```javascript
// Check if token is expired
const tokenExpiry = pm.collectionVariables.get("tokenExpiry");
const now = Date.now();

if (!tokenExpiry || now > parseInt(tokenExpiry)) {
    console.log("Token expired, would refresh here");
    // In real scenario, call token refresh endpoint
}
```

---

## 🏆 Challenge: Complete Auth Flow

Create a simulated login flow:

1. **Login Request** (POST)
   - Save returned token to variable
   - Save expiry time

2. **Protected Request**
   - Use saved token
   - Check for 401 and refresh if needed

3. **Logout Request**
   - Clear token variable

---

## ✅ Completion Checklist

- [ ] Understand Basic Auth
- [ ] Can use Bearer tokens
- [ ] Can send API keys
- [ ] Can manage tokens with variables
- [ ] Understand token refresh concepts

---

## 📝 Security Best Practices

1. **Never commit secrets to version control**
2. **Use environment variables for tokens**
3. **Rotate API keys regularly**
4. **Test both valid and invalid auth scenarios**
5. **Verify 401/403 responses are correct**

---

## ➡️ Next Exercise
[Exercise 6: CI/CD Integration](./exercise-06-cicd.md)

