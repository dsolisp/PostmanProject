# 📋 Postman Cheat Sheet

## Quick Reference for Daily Use

---

## 🧪 Test Assertions

### Status Codes
```javascript
// Exact status
pm.test("Status 200", () => pm.response.to.have.status(200));

// Status by name
pm.test("OK", () => pm.response.to.have.status("OK"));

// In range
pm.test("Success", () => {
    pm.expect(pm.response.code).to.be.within(200, 299);
});

// One of multiple
pm.test("200 or 201", () => {
    pm.expect(pm.response.code).to.be.oneOf([200, 201]);
});
```

### Response Body
```javascript
const res = pm.response.json();

// Property exists
pm.expect(res).to.have.property("id");

// Property value
pm.expect(res.id).to.equal(1);

// Nested property
pm.expect(res).to.have.nested.property("user.name");

// Type check
pm.expect(res.id).to.be.a("number");
pm.expect(res.name).to.be.a("string");
pm.expect(res.active).to.be.a("boolean");
pm.expect(res.items).to.be.an("array");
pm.expect(res.data).to.be.an("object");
```

### Strings
```javascript
pm.expect(str).to.equal("exact match");
pm.expect(str).to.include("contains this");
pm.expect(str).to.match(/^starts/);
pm.expect(str).to.match(/ends$/);
pm.expect(str).to.not.be.empty;
pm.expect(str).to.have.lengthOf(10);
```

### Arrays
```javascript
pm.expect(arr).to.be.an("array");
pm.expect(arr).to.have.lengthOf(5);
pm.expect(arr.length).to.be.at.least(1);
pm.expect(arr).to.include("item");
pm.expect(arr).to.deep.include({id: 1});
pm.expect(arr).to.be.empty;
```

### Numbers
```javascript
pm.expect(num).to.equal(42);
pm.expect(num).to.be.above(0);
pm.expect(num).to.be.below(100);
pm.expect(num).to.be.within(1, 10);
pm.expect(num).to.be.at.least(5);
pm.expect(num).to.be.at.most(10);
```

---

## 📦 Variables

### Set Variables
```javascript
// Collection
pm.collectionVariables.set("key", "value");

// Environment
pm.environment.set("key", "value");

// Global
pm.globals.set("key", "value");
```

### Get Variables
```javascript
pm.collectionVariables.get("key");
pm.environment.get("key");
pm.globals.get("key");
pm.variables.get("key");  // Any scope
```

### Clear Variables
```javascript
pm.collectionVariables.unset("key");
pm.environment.unset("key");
```

### In URLs/Body
```
{{variableName}}
```

---

## 🔧 Dynamic Variables

```
{{$randomInt}}        → Random integer
{{$randomUUID}}       → UUID
{{$timestamp}}        → Unix timestamp
{{$randomEmail}}      → Random email
{{$randomFirstName}}  → Random name
{{$randomBoolean}}    → true/false
```

---

## ⏱️ Performance Tests

```javascript
// Response time
pm.test("Fast", () => {
    pm.expect(pm.response.responseTime).to.be.below(500);
});

// Response size
pm.test("Small", () => {
    pm.expect(pm.response.responseSize).to.be.below(10000);
});
```

---

## 📨 Headers

```javascript
// Check header exists
pm.response.to.have.header("Content-Type");

// Get header value
const ct = pm.response.headers.get("Content-Type");

// Check value
pm.expect(ct).to.include("application/json");
```

---

## 🔄 Workflow Control

```javascript
// Jump to request
postman.setNextRequest("Request Name");

// Stop execution
postman.setNextRequest(null);
```

---

## 📝 Logging

```javascript
console.log("Message");
console.log("Data:", JSON.stringify(data, null, 2));
console.warn("Warning!");
console.error("Error!");
```

---

## 🛠️ Newman Commands

```bash
# Basic run
newman run collection.json

# With environment
newman run collection.json -e environment.json

# With data file
newman run collection.json -d data.csv

# HTML report
newman run collection.json -r htmlextra

# Specific folder
newman run collection.json --folder "Tests"
```

