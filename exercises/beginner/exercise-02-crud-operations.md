# 🎯 Exercise 2: CRUD Operations

## Objective
Practice all CRUD operations: Create, Read, Update, Delete.

## Time Required
45-60 minutes

---

## 📋 Tasks

### Task 1: CREATE - POST Request
Create a new blog post.

**Setup:**
- Method: `POST`
- URL: `https://jsonplaceholder.typicode.com/posts`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "title": "My First API Post",
  "body": "This post was created using Postman!",
  "userId": 1
}
```

**Expected Response:** Status `201 Created`

**Questions:**
- [ ] What `id` was assigned to your new post?
- [ ] Does the response include the data you sent?
- [ ] What happens if you send the same request again?

---

### Task 2: READ - Verify Creation
After creating, verify the post exists.

**URL:** `https://jsonplaceholder.typicode.com/posts/101`

**Note:** JSONPlaceholder is a fake API - it doesn't actually save data, but simulates the response.

---

### Task 3: UPDATE - PUT Request
Update a post completely.

**Setup:**
- Method: `PUT`
- URL: `https://jsonplaceholder.typicode.com/posts/1`
- Body:
```json
{
  "id": 1,
  "title": "Updated Title",
  "body": "Completely new body content",
  "userId": 1
}
```

**Questions:**
- [ ] What status code do you receive?
- [ ] What happens if you omit a required field?

---

### Task 4: UPDATE - PATCH Request
Partially update a post.

**Setup:**
- Method: `PATCH`
- URL: `https://jsonplaceholder.typicode.com/posts/1`
- Body:
```json
{
  "title": "Only Title Changed"
}
```

**Questions:**
- [ ] Compare the PATCH body size vs PUT body size
- [ ] Which approach is better for updating one field?

---

### Task 5: DELETE - Remove Resource
Delete a post.

**Setup:**
- Method: `DELETE`
- URL: `https://jsonplaceholder.typicode.com/posts/1`

**Questions:**
- [ ] What status code do you receive?
- [ ] What's in the response body?
- [ ] What happens if you DELETE the same post again?

---

## 🔬 Deep Dive: POST Variations

### Try sending invalid data:

**Empty Body:**
```json
{}
```

**Invalid JSON:**
```
{title: "No quotes"}
```

**Wrong Content-Type:**
Set Content-Type to `text/plain` instead of `application/json`

---

## 🏆 Challenge: Complete Workflow

Simulate a complete blog post lifecycle:

1. **CREATE** a new post
2. **READ** the created post
3. **UPDATE** the title
4. **DELETE** the post

Write down the sequence of requests and their responses.

---

## 💡 Pro Tips

### Request Body in Postman
1. Go to "Body" tab
2. Select "raw"
3. Change dropdown to "JSON"
4. Paste your JSON

### Headers Auto-Set
When you select JSON body type, Postman automatically sets:
`Content-Type: application/json`

---

## ✅ Completion Checklist

- [ ] Successfully created a resource with POST
- [ ] Understand 201 vs 200 status codes
- [ ] Can update with both PUT and PATCH
- [ ] Understand the difference between PUT and PATCH
- [ ] Can delete resources

---

## 📝 Solutions

<details>
<summary>Click to reveal</summary>

**Task 1:** Returns 201 with id: 101

**Task 3:** Returns 200 with updated data

**Task 4:** PATCH only needs fields you're changing

**Task 5:** Returns 200 with empty object {}

</details>

---

## ➡️ Next Exercise
[Exercise 3: Writing Your First Tests](../intermediate/exercise-03-basic-tests.md)

