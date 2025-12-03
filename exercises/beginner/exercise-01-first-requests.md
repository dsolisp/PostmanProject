# 🎯 Exercise 1: Your First API Requests

## Objective
Make your first API requests and understand the basics of HTTP communication.

## Time Required
30-45 minutes

---

## 📋 Tasks

### Task 1: GET a Single Post
Create a request to fetch a single blog post.

**Instructions:**
1. Create a new request in Postman
2. Set method: `GET`
3. Set URL: `https://jsonplaceholder.typicode.com/posts/1`
4. Click Send

**Expected Response:**
```json
{
  "userId": 1,
  "id": 1,
  "title": "sunt aut facere repellat provident occaecati...",
  "body": "quia et suscipit..."
}
```

**Questions to Answer:**
- [ ] What status code did you receive?
- [ ] How long did the request take (response time)?
- [ ] What Content-Type header is in the response?

---

### Task 2: GET All Users
Fetch all users from the API.

**URL:** `https://jsonplaceholder.typicode.com/users`

**Questions:**
- [ ] How many users are returned?
- [ ] What fields does each user have?
- [ ] Find the user from "Romaguera-Crona" company

---

### Task 3: GET with Query Parameters
Filter posts by userId.

**URL:** `https://jsonplaceholder.typicode.com/posts?userId=1`

**Questions:**
- [ ] How many posts belong to userId 1?
- [ ] How does this differ from `/users/1/posts`?

---

### Task 4: GET Nested Resources
Get all comments for post #1.

**Try these URLs:**
1. `https://jsonplaceholder.typicode.com/posts/1/comments`
2. `https://jsonplaceholder.typicode.com/comments?postId=1`

**Questions:**
- [ ] Do both return the same data?
- [ ] Which approach is more RESTful?

---

### Task 5: Handle a 404
Request a resource that doesn't exist.

**URL:** `https://jsonplaceholder.typicode.com/posts/999`

**Questions:**
- [ ] What status code do you receive?
- [ ] What's in the response body?

---

## 🏆 Bonus Challenge

Create a request that answers this question:
> "What is the email of the user who wrote post #5?"

**Hint:** You'll need to:
1. GET post #5 to find userId
2. GET that user to find email

---

## ✅ Completion Checklist

Before moving on, ensure you can:
- [ ] Create GET requests in Postman
- [ ] Read response body and headers
- [ ] Understand status codes (200, 404)
- [ ] Use query parameters
- [ ] Navigate nested resources

---

## 📝 Solution Notes

<details>
<summary>Click to reveal solutions</summary>

**Task 1:** Status 200, Content-Type: application/json

**Task 2:** 10 users; user from Romaguera-Crona is "Leanne Graham" (id: 1)

**Task 3:** 10 posts for userId 1

**Task 4:** Both return same 5 comments; nested resource is more RESTful

**Task 5:** Status 200 with empty object `{}` (JSONPlaceholder doesn't return 404)

**Bonus:** Post 5 has userId 1, User 1 email is `Sincere@april.biz`
</details>

---

## ➡️ Next Exercise
[Exercise 2: Creating and Modifying Data](./exercise-02-crud-operations.md)

