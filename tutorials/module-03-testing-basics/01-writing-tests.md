# 📚 Module 3: Writing Effective API Tests

## Learning Objectives
- Master pm.test() syntax
- Use Chai assertions effectively
- Validate response structure
- Create maintainable tests

---

## 🎯 The Anatomy of a Postman Test

```javascript
pm.test("Test Name", function() {
    // Assertions go here
    pm.expect(actual).to.equal(expected);
});
```

### Components:
1. **pm.test()** - Wrapper function
2. **"Test Name"** - Descriptive name
3. **Callback function** - Contains assertions
4. **pm.expect()** - Chai assertion

---

## 🧪 Status Code Tests

```javascript
// Method 1: Exact code
pm.test("Status is 200", function() {
    pm.response.to.have.status(200);
});

// Method 2: Status name
pm.test("Status is OK", function() {
    pm.response.to.have.status("OK");
});

// Method 3: Range check
pm.test("Success response", function() {
    pm.expect(pm.response.code).to.be.within(200, 299);
});

// Method 4: One of multiple
pm.test("200 or 201", function() {
    pm.expect(pm.response.code).to.be.oneOf([200, 201]);
});
```

---

## 📋 Response Body Tests

```javascript
const response = pm.response.json();

// Property exists
pm.test("Has id", function() {
    pm.expect(response).to.have.property("id");
});

// Property value
pm.test("ID is 1", function() {
    pm.expect(response.id).to.equal(1);
});

// Nested property
pm.test("Has user name", function() {
    pm.expect(response.user.name).to.exist;
});

// Type checking
pm.test("ID is number", function() {
    pm.expect(response.id).to.be.a("number");
});
```

---

## 📝 String Assertions

```javascript
const response = pm.response.json();

// Exact match
pm.test("Title matches", () => {
    pm.expect(response.title).to.equal("Hello World");
});

// Contains
pm.test("Title contains Hello", () => {
    pm.expect(response.title).to.include("Hello");
});

// Starts with
pm.test("Starts with Hello", () => {
    pm.expect(response.title).to.match(/^Hello/);
});

// Not empty
pm.test("Title not empty", () => {
    pm.expect(response.title).to.not.be.empty;
});

// Length
pm.test("Title length", () => {
    pm.expect(response.title).to.have.lengthOf(11);
});
```

---

## 📊 Array Assertions

```javascript
const items = pm.response.json();

// Is array
pm.test("Is array", () => {
    pm.expect(items).to.be.an("array");
});

// Length
pm.test("Has 10 items", () => {
    pm.expect(items).to.have.lengthOf(10);
});

// At least
pm.test("Has items", () => {
    pm.expect(items.length).to.be.at.least(1);
});

// Contains object with property
pm.test("Contains admin", () => {
    const hasAdmin = items.some(i => i.role === "admin");
    pm.expect(hasAdmin).to.be.true;
});

// All items have property
pm.test("All have id", () => {
    const allHaveId = items.every(i => i.id !== undefined);
    pm.expect(allHaveId).to.be.true;
});
```

---

## ⏱️ Performance Tests

```javascript
// Response time under threshold
pm.test("Fast response", () => {
    pm.expect(pm.response.responseTime).to.be.below(500);
});

// Response size
pm.test("Small response", () => {
    pm.expect(pm.response.responseSize).to.be.below(10000);
});
```

---

## 🔧 Header Tests

```javascript
// Header exists
pm.test("Has Content-Type", () => {
    pm.response.to.have.header("Content-Type");
});

// Header value
pm.test("JSON response", () => {
    pm.expect(pm.response.headers.get("Content-Type"))
      .to.include("application/json");
});
```

---

## ⚡ Pro Tips

### 1. Use Descriptive Names
```javascript
// ❌ Bad
pm.test("test1", ...);

// ✅ Good
pm.test("POST /users returns 201 with user id", ...);
```

### 2. One Assertion Per Test (Usually)
```javascript
// ❌ Too many assertions
pm.test("Everything", () => {
    pm.expect(status).to.equal(200);
    pm.expect(body.id).to.exist;
    pm.expect(body.name).to.equal("John");
});

// ✅ Focused tests
pm.test("Status 200", () => pm.response.to.have.status(200));
pm.test("Has id", () => pm.expect(response.id).to.exist);
```

### 3. Parse JSON Once
```javascript
// ✅ Do this at the top
const response = pm.response.json();

// Then use in all tests
pm.test("Test 1", () => pm.expect(response.id).to.exist);
pm.test("Test 2", () => pm.expect(response.name).to.exist);
```

---

## ➡️ Next Lesson
[Lesson 2: Schema Validation](./02-schema-validation.md)

