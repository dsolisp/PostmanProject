# 🎯 Exercise 3: Writing Your First Tests

## Objective
Write comprehensive tests for API responses.

## Time Required
60 minutes

---

## 📋 Setup

Use this request for all tasks:
- **URL:** `https://jsonplaceholder.typicode.com/posts/1`
- **Method:** GET

---

## Task 1: Status Code Tests

Add these tests to the "Tests" tab:

```javascript
// Test 1: Check for 200 status
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Test 2: Check status by name


// Test 3: Verify it's in success range

```

**Your Turn:** Complete tests 2 and 3.

<details>
<summary>Hint</summary>

```javascript
pm.response.to.have.status("OK");
pm.expect(pm.response.code).to.be.within(200, 299);
```
</details>

---

## Task 2: Response Body Tests

Write tests to validate the response:

```javascript
const response = pm.response.json();

// Test: Response has 'id' property


// Test: id equals 1


// Test: userId equals 1


// Test: title is a string


// Test: title is not empty

```

**Complete all 5 tests.**

---

## Task 3: Array Response Tests

**URL:** `https://jsonplaceholder.typicode.com/posts`

Write tests for:
- [ ] Response is an array
- [ ] Array has 100 items
- [ ] First item has id = 1
- [ ] All items have title property
- [ ] No items have empty titles

```javascript
const posts = pm.response.json();

// Your tests here:

```

---

## Task 4: Performance Tests

Write tests that check:
- Response time is under 1 second
- Response time is under 500ms (target)
- Response size is under 100KB

```javascript
// Performance tests:

```

---

## Task 5: Header Tests

Write tests for response headers:
- Content-Type header exists
- Content-Type includes "application/json"
- Response has Date header

```javascript
// Header tests:

```

---

## 🏆 Challenge: Complete Test Suite

Create a comprehensive test for this endpoint:
`GET https://jsonplaceholder.typicode.com/users/1`

Write at least 10 tests covering:
- Status code
- Response structure
- Data types
- Nested objects (address, company)
- Array properties (geo coordinates)

---

## ✅ Completion Checklist

- [ ] Can test status codes multiple ways
- [ ] Can validate property existence
- [ ] Can check property values
- [ ] Can test arrays
- [ ] Can test performance
- [ ] Can test headers

---

## 📝 Solutions

<details>
<summary>Task 2 Solutions</summary>

```javascript
const response = pm.response.json();

pm.test("Has id property", () => {
    pm.expect(response).to.have.property("id");
});

pm.test("id equals 1", () => {
    pm.expect(response.id).to.equal(1);
});

pm.test("userId equals 1", () => {
    pm.expect(response.userId).to.equal(1);
});

pm.test("title is string", () => {
    pm.expect(response.title).to.be.a("string");
});

pm.test("title not empty", () => {
    pm.expect(response.title).to.not.be.empty;
});
```
</details>

<details>
<summary>Task 3 Solutions</summary>

```javascript
const posts = pm.response.json();

pm.test("Is array", () => {
    pm.expect(posts).to.be.an("array");
});

pm.test("Has 100 items", () => {
    pm.expect(posts).to.have.lengthOf(100);
});

pm.test("First id is 1", () => {
    pm.expect(posts[0].id).to.equal(1);
});

pm.test("All have title", () => {
    posts.forEach(post => {
        pm.expect(post).to.have.property("title");
    });
});

pm.test("No empty titles", () => {
    const hasEmpty = posts.some(p => !p.title);
    pm.expect(hasEmpty).to.be.false;
});
```
</details>

---

## ➡️ Next Exercise
[Exercise 4: Variables and Chaining](./exercise-04-variables.md)

