# 📚 Lesson 3: HTTP Methods Deep Dive

## Learning Objectives
- Master all HTTP methods
- Understand idempotency and safety
- Know when to use each method
- Practice CRUD operations

---

## 🎯 The HTTP Methods Family

### CRUD Operations Mapping

| CRUD | HTTP Method | Description |
|------|-------------|-------------|
| **C**reate | POST | Create new resource |
| **R**ead | GET | Retrieve resource |
| **U**pdate | PUT/PATCH | Modify resource |
| **D**elete | DELETE | Remove resource |

---

## 📖 GET - Retrieve Data

```http
GET /users/123
```

### Characteristics:
- ✅ **Safe**: Doesn't modify data
- ✅ **Idempotent**: Same result every time
- ✅ **Cacheable**: Responses can be cached
- ❌ **No body**: Data in URL only

### Examples:
```
GET /users              → Get all users
GET /users/123          → Get specific user
GET /users?role=admin   → Filter users
GET /posts?page=2&limit=10  → Pagination
```

---

## ➕ POST - Create Data

```http
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Characteristics:
- ❌ **Not safe**: Creates new data
- ❌ **Not idempotent**: Each call creates new resource
- ❌ **Not cacheable**: By default
- ✅ **Has body**: Data in request body

### Response:
```
Status: 201 Created
Location: /users/124

{
  "id": 124,
  "name": "John Doe",
  "email": "john@example.com"
}
```

---

## ✏️ PUT - Full Update

```http
PUT /users/123
Content-Type: application/json

{
  "id": 123,
  "name": "John Updated",
  "email": "john.new@example.com",
  "role": "admin"
}
```

### Key Point: FULL REPLACEMENT
You must send **all fields**, even unchanged ones!

### Characteristics:
- ❌ **Not safe**: Modifies data
- ✅ **Idempotent**: Same PUT = same result
- ✅ **Has body**: Complete resource

---

## 🔧 PATCH - Partial Update

```http
PATCH /users/123
Content-Type: application/json

{
  "email": "newemail@example.com"
}
```

### Key Point: PARTIAL UPDATE
Only send fields you want to change!

### PUT vs PATCH:
| Aspect | PUT | PATCH |
|--------|-----|-------|
| Payload | Complete resource | Only changed fields |
| Missing fields | Reset to default | Unchanged |
| Idempotent | Yes | Usually yes |

---

## 🗑️ DELETE - Remove Data

```http
DELETE /users/123
```

### Characteristics:
- ❌ **Not safe**: Removes data
- ✅ **Idempotent**: Delete twice = same result
- ⚠️ **Body optional**: Usually empty

### Response Options:
```
204 No Content (success, no body)
200 OK (success, returns deleted resource)
404 Not Found (already deleted)
```

---

## 📊 Method Properties Summary

| Method | Safe | Idempotent | Body | Use Case |
|--------|------|------------|------|----------|
| GET | ✅ | ✅ | ❌ | Read |
| POST | ❌ | ❌ | ✅ | Create |
| PUT | ❌ | ✅ | ✅ | Full update |
| PATCH | ❌ | ✅* | ✅ | Partial update |
| DELETE | ❌ | ✅ | ⚠️ | Remove |

---

## 🧪 Practice Exercises

Complete these in Postman:

### Exercise 1: GET
```
GET https://jsonplaceholder.typicode.com/posts/1
Expected: 200 OK with post data
```

### Exercise 2: POST
```
POST https://jsonplaceholder.typicode.com/posts
Headers: Content-Type: application/json
Body: {"title": "My Post", "body": "Content", "userId": 1}
Expected: 201 Created with id
```

### Exercise 3: PUT
```
PUT https://jsonplaceholder.typicode.com/posts/1
Body: {"id": 1, "title": "Updated", "body": "New content", "userId": 1}
Expected: 200 OK
```

### Exercise 4: DELETE
```
DELETE https://jsonplaceholder.typicode.com/posts/1
Expected: 200 OK
```

---

## ➡️ Next Lesson
[Lesson 4: HTTP Status Codes](./04-status-codes.md)

