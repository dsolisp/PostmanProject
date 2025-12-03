# 🔧 Common API Test Patterns

## Reusable patterns for everyday testing

---

## 📋 Pattern 1: CRUD Testing

### Structure
```javascript
// CREATE
pm.test("Create returns 201", () => {
    pm.response.to.have.status(201);
    const created = pm.response.json();
    pm.collectionVariables.set("resourceId", created.id);
});

// READ
pm.test("Get returns correct resource", () => {
    const id = pm.collectionVariables.get("resourceId");
    const resource = pm.response.json();
    pm.expect(resource.id).to.equal(id);
});

// UPDATE
pm.test("Update returns modified data", () => {
    pm.response.to.have.status(200);
    const updated = pm.response.json();
    pm.expect(updated.name).to.equal("New Name");
});

// DELETE
pm.test("Delete successful", () => {
    pm.expect(pm.response.code).to.be.oneOf([200, 204]);
});
```

---

## 📋 Pattern 2: Authentication Flow

### Login and Store Token
```javascript
// In Login request tests:
pm.test("Login successful", () => {
    pm.response.to.have.status(200);
    const auth = pm.response.json();
    pm.collectionVariables.set("authToken", auth.token);
    pm.collectionVariables.set("tokenExpiry", Date.now() + 3600000);
});
```

### Check Token Before Requests
```javascript
// In pre-request script:
const expiry = pm.collectionVariables.get("tokenExpiry");
if (!expiry || Date.now() > parseInt(expiry)) {
    console.log("Token expired - need refresh");
    // Could call refresh endpoint
}
```

---

## 📋 Pattern 3: Pagination Testing

```javascript
const response = pm.response.json();

pm.test("Pagination metadata present", () => {
    pm.expect(response).to.have.property("page");
    pm.expect(response).to.have.property("totalPages");
    pm.expect(response).to.have.property("totalItems");
});

pm.test("Page size respected", () => {
    const limit = parseInt(pm.request.url.query.get("limit"));
    pm.expect(response.data.length).to.be.at.most(limit);
});

pm.test("First page has page=1", () => {
    pm.expect(response.page).to.equal(1);
});
```

---

## 📋 Pattern 4: Error Response Validation

```javascript
pm.test("Error has correct structure", () => {
    const error = pm.response.json();
    pm.expect(error).to.have.property("message");
    pm.expect(error).to.have.property("code");
});

pm.test("Error message is descriptive", () => {
    const error = pm.response.json();
    pm.expect(error.message).to.be.a("string");
    pm.expect(error.message.length).to.be.above(5);
});
```

---

## 📋 Pattern 5: Schema Validation

```javascript
const schema = {
    type: "object",
    required: ["id", "name", "email"],
    properties: {
        id: { type: "number" },
        name: { type: "string" },
        email: { type: "string", format: "email" }
    }
};

pm.test("Response matches schema", () => {
    const response = pm.response.json();
    pm.expect(tv4.validate(response, schema)).to.be.true;
});
```

---

## 📋 Pattern 6: Array Validation

```javascript
const items = pm.response.json();

pm.test("All items valid", () => {
    items.forEach((item, index) => {
        pm.expect(item.id, `Item ${index} missing id`).to.exist;
        pm.expect(item.name, `Item ${index} missing name`).to.exist;
    });
});

pm.test("No duplicates", () => {
    const ids = items.map(i => i.id);
    const uniqueIds = [...new Set(ids)];
    pm.expect(ids.length).to.equal(uniqueIds.length);
});
```

---

## 📋 Pattern 7: Performance Thresholds

```javascript
pm.test("Response time acceptable", () => {
    const threshold = parseInt(pm.environment.get("responseTimeThreshold")) || 1000;
    pm.expect(pm.response.responseTime).to.be.below(threshold);
});
```

---

## 📋 Pattern 8: Conditional Tests

```javascript
// Only test if applicable
if (pm.response.code === 200) {
    pm.test("Success response valid", () => {
        const data = pm.response.json();
        pm.expect(data).to.have.property("result");
    });
} else {
    pm.test("Error response valid", () => {
        const error = pm.response.json();
        pm.expect(error).to.have.property("message");
    });
}
```

---

## 📋 Pattern 9: Data Cleanup

```javascript
// In teardown request:
pm.test("Cleanup successful", () => {
    pm.expect(pm.response.code).to.be.oneOf([200, 204, 404]);
    
    // Clear test variables
    pm.collectionVariables.unset("testResourceId");
    pm.collectionVariables.unset("testToken");
});
```

