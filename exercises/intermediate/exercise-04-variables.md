# 🎯 Exercise 4: Variables and Request Chaining

## Objective
Master variables and chain requests together.

## Time Required
45-60 minutes

---

## 📋 Part 1: Collection Variables

### Task 1.1: Set Up Variables

Create these collection variables:
- `baseUrl`: `https://jsonplaceholder.typicode.com`
- `postId`: `1`
- `userId`: `1`

**How to Create:**
1. Click collection → Variables tab
2. Add variable name and initial value
3. Save

---

### Task 1.2: Use Variables in URL

Update your GET request:

**Before:** `https://jsonplaceholder.typicode.com/posts/1`
**After:** `{{baseUrl}}/posts/{{postId}}`

Run it. Does it work?

---

### Task 1.3: Set Variables in Scripts

In Pre-request Script:
```javascript
// Generate random post ID (1-100)
const randomId = Math.floor(Math.random() * 100) + 1;
pm.collectionVariables.set("randomPostId", randomId);
console.log("Will fetch post:", randomId);
```

Update URL to: `{{baseUrl}}/posts/{{randomPostId}}`

Run multiple times. See different posts!

---

## 📋 Part 2: Request Chaining

### Task 2.1: Chain Two Requests

**Request A: Get Post**
- URL: `{{baseUrl}}/posts/5`
- Tests tab:
```javascript
const post = pm.response.json();
// Save userId for next request
pm.collectionVariables.set("extractedUserId", post.userId);
console.log("Saved userId:", post.userId);
```

**Request B: Get User from Post**
- URL: `{{baseUrl}}/users/{{extractedUserId}}`
- Tests tab:
```javascript
const user = pm.response.json();
pm.test("Got correct user", () => {
    const expectedId = pm.collectionVariables.get("extractedUserId");
    pm.expect(user.id).to.equal(expectedId);
});
console.log("Author:", user.name);
```

**Run both in sequence!**

---

### Task 2.2: Create → Read → Update → Delete

Create a complete CRUD chain:

**1. CREATE**
```javascript
// Pre-request: Generate unique title
pm.collectionVariables.set("postTitle", "Post " + Date.now());
```

POST to `{{baseUrl}}/posts`
```json
{
  "title": "{{postTitle}}",
  "body": "Created via Postman",
  "userId": 1
}
```

```javascript
// Tests: Save created ID
const post = pm.response.json();
pm.collectionVariables.set("createdId", post.id);
```

**2. READ**
GET `{{baseUrl}}/posts/{{createdId}}`

**3. UPDATE**
PATCH `{{baseUrl}}/posts/{{createdId}}`
```json
{"title": "Updated Title"}
```

**4. DELETE**
DELETE `{{baseUrl}}/posts/{{createdId}}`

---

## 📋 Part 3: Environment Variables

### Task 3.1: Create Environments

Create two environments:

**Development:**
- `baseUrl`: `https://jsonplaceholder.typicode.com`
- `apiVersion`: `v1`

**Production:** (simulated)
- `baseUrl`: `https://jsonplaceholder.typicode.com`
- `apiVersion`: `v2`

### Task 3.2: Switch Environments

1. Select "Development" environment
2. Run request
3. Switch to "Production"
4. Run same request

**Use Case:** Same tests, different servers!

---

## 🏆 Challenge: Dynamic Workflow

Create a collection that:
1. Gets all users
2. Picks a random user
3. Gets all posts by that user
4. Picks a random post
5. Gets all comments on that post

Each request uses data from the previous!

---

## ✅ Completion Checklist

- [ ] Can create collection variables
- [ ] Can use variables in URLs
- [ ] Can set variables in scripts
- [ ] Can chain requests together
- [ ] Understand environments

---

## 📝 Solutions

<details>
<summary>Random User Chain Solution</summary>

```javascript
// Request 1: Get users
// Tests:
const users = pm.response.json();
const randomUser = users[Math.floor(Math.random() * users.length)];
pm.collectionVariables.set("randomUserId", randomUser.id);

// Request 2: Get user's posts
// URL: {{baseUrl}}/users/{{randomUserId}}/posts
// Tests:
const posts = pm.response.json();
const randomPost = posts[Math.floor(Math.random() * posts.length)];
pm.collectionVariables.set("randomPostId", randomPost.id);

// Request 3: Get post's comments
// URL: {{baseUrl}}/posts/{{randomPostId}}/comments
```
</details>

---

## ➡️ Next Exercise
[Exercise 5: Authentication](../advanced/exercise-05-authentication.md)

