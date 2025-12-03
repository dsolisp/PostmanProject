# 📝 Quiz 2: API Testing with Postman

## Instructions
- 20 questions
- Passing score: 80% (16/20)
- Time limit: 25 minutes

---

## Questions

### 1. What function wraps Postman test assertions?
- A) `assert()`
- B) `pm.test()`
- C) `test()`
- D) `pm.assert()`

### 2. How do you check if status code is 200?
- A) `pm.response.status(200)`
- B) `pm.response.to.have.status(200)`
- C) `pm.expect(200)`
- D) `pm.code.equals(200)`

### 3. Which gets JSON from response body?
- A) `pm.response.body`
- B) `pm.response.getJson()`
- C) `pm.response.json()`
- D) `pm.body.toJSON()`

### 4. How do you set a collection variable?
- A) `pm.setVariable("key", "value")`
- B) `pm.collectionVariables.set("key", "value")`
- C) `pm.collection.set("key", "value")`
- D) `pm.vars.collection.set("key", "value")`

### 5. Variable syntax in URLs is:
- A) `${variable}`
- B) `{{variable}}`
- C) `%variable%`
- D) `[variable]`

### 6. Which runs BEFORE the request?
- A) Tests tab
- B) Pre-request Script tab
- C) Headers tab
- D) Body tab

### 7. To check if property exists:
- A) `pm.expect(obj).hasProperty("id")`
- B) `pm.expect(obj).to.have.property("id")`
- C) `pm.expect(obj.id).exists()`
- D) `pm.property(obj, "id")`

### 8. How do you check array length?
- A) `pm.expect(arr).length(5)`
- B) `pm.expect(arr).to.have.lengthOf(5)`
- C) `pm.expect(arr.length).is(5)`
- D) `pm.array(arr).length(5)`

### 9. Variable scope priority (highest to lowest)?
- A) Global > Environment > Collection > Local
- B) Local > Data > Environment > Collection > Global
- C) Environment > Global > Collection > Local
- D) Collection > Environment > Local > Global

### 10. Check response time under 500ms:
- A) `pm.expect(pm.response.time).below(500)`
- B) `pm.expect(pm.response.responseTime).to.be.below(500)`
- C) `pm.response.time.lessThan(500)`
- D) `pm.test.time(500)`

### 11. What is Newman?
- A) A Postman feature
- B) Command-line collection runner
- C) A test framework
- D) An API type

### 12. How to skip to specific request in Runner?
- A) `pm.skipTo("Request Name")`
- B) `postman.setNextRequest("Request Name")`
- C) `pm.goto("Request Name")`
- D) `pm.next("Request Name")`

### 13. To check value type is string:
- A) `pm.expect(val).type("string")`
- B) `pm.expect(val).to.be.a("string")`
- C) `pm.expect(val).isString()`
- D) `pm.type(val, "string")`

### 14. Which stores data between requests?
- A) Local variables only
- B) Headers
- C) Collection or environment variables
- D) Request body

### 15. Built-in dynamic variable for timestamp:
- A) `{{time}}`
- B) `{{$timestamp}}`
- C) `{{current_time}}`
- D) `{{now}}`

### 16. To stop collection execution:
- A) `pm.stop()`
- B) `pm.exit()`
- C) `postman.setNextRequest(null)`
- D) `pm.abort()`

### 17. Data files for data-driven testing:
- A) XML and HTML
- B) CSV and JSON
- C) TXT and YAML
- D) SQL and Excel

### 18. Check response contains "success":
- A) `pm.expect(pm.response.text()).to.include("success")`
- B) `pm.response.contains("success")`
- C) `pm.text.has("success")`
- D) `pm.body.includes("success")`

### 19. Postman Monitors are used for:
- A) Code review
- B) Scheduled API testing
- C) Database queries
- D) File storage

### 20. To check value is NOT empty:
- A) `pm.expect(val).notEmpty()`
- B) `pm.expect(val).to.not.be.empty`
- C) `pm.expect(val).hasValue()`
- D) `pm.notEmpty(val)`

---

## Answer Key

<details>
<summary>Click to reveal answers</summary>

1. B - pm.test()
2. B - pm.response.to.have.status(200)
3. C - pm.response.json()
4. B - pm.collectionVariables.set("key", "value")
5. B - {{variable}}
6. B - Pre-request Script tab
7. B - pm.expect(obj).to.have.property("id")
8. B - pm.expect(arr).to.have.lengthOf(5)
9. B - Local > Data > Environment > Collection > Global
10. B - pm.expect(pm.response.responseTime).to.be.below(500)
11. B - Command-line collection runner
12. B - postman.setNextRequest("Request Name")
13. B - pm.expect(val).to.be.a("string")
14. C - Collection or environment variables
15. B - {{$timestamp}}
16. C - postman.setNextRequest(null)
17. B - CSV and JSON
18. A - pm.expect(pm.response.text()).to.include("success")
19. B - Scheduled API testing
20. B - pm.expect(val).to.not.be.empty

**Scoring:**
- 18-20: Excellent!
- 16-17: Good
- Below 16: Review needed
</details>

