# 🎓 Final Comprehensive Exam

## Senior API Tester Certification

**Duration:** 90 minutes
**Total Points:** 100
**Passing Score:** 75%

---

## Part 1: Multiple Choice (30 points)

### Questions 1-15 (2 points each)

**1. Which HTTP method is NOT idempotent?**
- A) GET
- B) PUT
- C) POST
- D) DELETE

**2. OAuth 2.0 Authorization Code flow is best for:**
- A) Mobile apps without backend
- B) Server-side web applications
- C) JavaScript-only SPAs
- D) Machine-to-machine communication

**3. GraphQL queries are sent via:**
- A) GET with query in URL
- B) POST with query in body
- C) Either A or B
- D) PUT requests only

**4. A 429 status code means:**
- A) Server error
- B) Authentication required
- C) Rate limit exceeded
- D) Resource not found

**5. Schema validation in Postman uses:**
- A) JSON Schema
- B) XML Schema
- C) Protobuf
- D) YAML

**6. For CI/CD integration, Postman collections are run using:**
- A) Postman Runner only
- B) Newman CLI
- C) Web browser
- D) cURL

**7. Contract testing ensures:**
- A) API performance
- B) API security
- C) API follows agreed specification
- D) API availability

**8. Which is NOT a SOAP characteristic?**
- A) Uses XML
- B) Stateless
- C) Has strict standards
- D) Uses JSON primarily

**9. Mock servers in Postman are useful for:**
- A) Production deployments
- B) Testing before API is built
- C) Load testing
- D) Security scanning

**10. Pre-request scripts run:**
- A) After response received
- B) Before request is sent
- C) Only in collection runner
- D) Only with Newman

**11. To test pagination, you should verify:**
- A) Only first page works
- B) First page, last page, invalid page
- C) Only total count
- D) Only page size

**12. API versioning is commonly done via:**
- A) URL path, headers, or query params
- B) Request body only
- C) Response headers only
- D) Authentication tokens

**13. Which assertion checks nested object property?**
- A) `pm.expect(obj).nested("a.b")`
- B) `pm.expect(obj).to.have.nested.property("a.b")`
- C) `pm.expect(obj.a.b).defined()`
- D) `pm.nested(obj, "a.b")`

**14. For security testing, you should test:**
- A) SQL injection, XSS, auth bypass
- B) Only positive scenarios
- C) Only performance
- D) Only with valid data

**15. Environment variables are best for:**
- A) Hardcoding values
- B) Values that change between environments
- C) Test assertions
- D) Request bodies only

---

## Part 2: Practical Scenarios (40 points)

### Scenario 1: Test Script Writing (15 points)

Write Postman tests for this endpoint response:

```json
{
  "data": {
    "users": [
      {"id": 1, "name": "John", "role": "admin", "active": true},
      {"id": 2, "name": "Jane", "role": "user", "active": true}
    ],
    "pagination": {
      "page": 1,
      "totalPages": 5,
      "totalUsers": 48
    }
  },
  "meta": {
    "timestamp": "2024-01-15T10:30:00Z",
    "version": "2.0"
  }
}
```

Write tests that verify:
1. Status is 200 (2 pts)
2. `data.users` is an array with at least 1 item (3 pts)
3. All users have `id`, `name`, `role` properties (3 pts)
4. At least one user has role "admin" (3 pts)
5. Pagination data is present and valid (4 pts)

---

### Scenario 2: Request Chaining (10 points)

Design a test workflow for:
1. Create a user
2. Get the created user
3. Update the user
4. Delete the user

For each step, describe:
- What data to capture
- What variables to set
- What tests to run

---

### Scenario 3: Error Handling (15 points)

List 5 negative test cases for a `POST /users` endpoint and what you'd assert for each:

| Test Case | Expected Status | Assertion |
|-----------|-----------------|-----------|
| 1. | | |
| 2. | | |
| 3. | | |
| 4. | | |
| 5. | | |

---

## Part 3: Short Answer (30 points)

### Question 1 (6 points)
Explain the difference between:
- Authentication vs Authorization
- 401 vs 403 status codes

### Question 2 (6 points)
What is the difference between PUT and PATCH? When would you use each?

### Question 3 (6 points)
Describe how you would set up API tests in a CI/CD pipeline using Newman. Include:
- Installation steps
- Run command
- Handling failures

### Question 4 (6 points)
What are three key differences between REST and GraphQL? Which would you choose for a mobile app and why?

### Question 5 (6 points)
How would you approach performance testing for an API? List 3 metrics you'd measure and thresholds you'd set.

---

## Answer Sheet

Submit your answers in the provided format. Good luck! 🍀

---

## Grading Rubric

<details>
<summary>For Instructors Only</summary>

**Part 1:** 2 points each, answers: C, B, C, C, A, B, C, D, B, B, B, A, B, A, B

**Part 2 Scenario 1:**
```javascript
pm.test("Status 200", () => pm.response.to.have.status(200));

const res = pm.response.json();

pm.test("Users array with items", () => {
    pm.expect(res.data.users).to.be.an("array").with.length.at.least(1);
});

pm.test("All users have required props", () => {
    res.data.users.forEach(user => {
        pm.expect(user).to.have.all.keys("id", "name", "role");
    });
});

pm.test("Has admin user", () => {
    const hasAdmin = res.data.users.some(u => u.role === "admin");
    pm.expect(hasAdmin).to.be.true;
});

pm.test("Valid pagination", () => {
    pm.expect(res.data.pagination.page).to.be.a("number");
    pm.expect(res.data.pagination.totalPages).to.be.at.least(1);
});
```
</details>

