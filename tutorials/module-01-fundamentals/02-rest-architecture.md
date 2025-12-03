# 📚 Lesson 2: Understanding REST Architecture

## Learning Objectives
- Define REST and its principles
- Understand RESTful API design
- Learn about resources and endpoints
- Compare REST to other architectures

---

## 🎯 What is REST?

**REST** = **RE**presentational **S**tate **T**ransfer

REST is an **architectural style** for designing networked applications. It was defined by Roy Fielding in 2000.

### REST is NOT:
- ❌ A protocol (like HTTP)
- ❌ A standard (like SOAP)
- ❌ A framework or library

### REST IS:
- ✅ A set of guidelines/constraints
- ✅ An architectural style
- ✅ A way of thinking about APIs

---

## 🏛️ The 6 REST Constraints

### 1. Client-Server
```
Client ◀──────────▶ Server
(UI)                (Data)
```
- Separation of concerns
- Client handles UI, Server handles data

### 2. Stateless
Each request contains ALL information needed:
```
❌ Server: "Who is this? What did they want last time?"
✅ Client: "I'm User 123, here's my token, I want post #5"
```

### 3. Cacheable
Responses must define if they can be cached:
```
Cache-Control: max-age=3600  (Cache for 1 hour)
Cache-Control: no-cache       (Don't cache)
```

### 4. Uniform Interface
Consistent way to interact with resources:
- Resources identified by URLs
- Standard HTTP methods
- Self-descriptive messages

### 5. Layered System
Client doesn't know if it's talking to end server:
```
Client → Load Balancer → Cache → Server
         (Client doesn't know about these layers)
```

### 6. Code on Demand (Optional)
Server can send executable code (like JavaScript).

---

## 🔗 Resources and URIs

### What is a Resource?
Anything that can be named and addressed:
- Users, Posts, Products, Orders, etc.

### URI Design Best Practices

| ✅ Good | ❌ Bad | Why? |
|---------|--------|------|
| `/users` | `/getUsers` | Use nouns, not verbs |
| `/users/123` | `/user?id=123` | Use path for IDs |
| `/users/123/posts` | `/getUserPosts?id=123` | Hierarchical |
| `/posts` | `/Posts` | Lowercase preferred |

### Examples:
```
GET    /users           → List all users
GET    /users/123       → Get user 123
POST   /users           → Create new user
PUT    /users/123       → Update user 123
DELETE /users/123       → Delete user 123

GET    /users/123/posts → Get posts by user 123
```

---

## 🔄 REST vs Other Architectures

### REST vs SOAP

| Feature | REST | SOAP |
|---------|------|------|
| Format | JSON/XML | XML only |
| Complexity | Simple | Complex |
| Speed | Fast | Slower |
| Caching | Yes | Limited |
| Standards | Guidelines | Strict spec |

### REST vs GraphQL

| Feature | REST | GraphQL |
|---------|------|---------|
| Endpoints | Multiple | Single |
| Data fetching | Fixed | Flexible |
| Over-fetching | Common | Avoided |
| Learning curve | Lower | Higher |

---

## ✅ Knowledge Check

1. **What does REST stand for?**
   <details>
   <summary>Answer</summary>
   REpresentational State Transfer
   </details>

2. **What does "stateless" mean?**
   <details>
   <summary>Answer</summary>
   Each request must contain all information needed; server doesn't remember previous requests
   </details>

3. **Which is correct: `/getUsers` or `/users`?**
   <details>
   <summary>Answer</summary>
   `/users` - REST uses nouns, not verbs
   </details>

---

## 📝 Hands-on Exercise

Try these requests in Postman:

```
# 1. Get all posts
GET https://jsonplaceholder.typicode.com/posts

# 2. Get single post
GET https://jsonplaceholder.typicode.com/posts/1

# 3. Get posts by user
GET https://jsonplaceholder.typicode.com/users/1/posts

# 4. Get comments on a post
GET https://jsonplaceholder.typicode.com/posts/1/comments
```

**Notice the pattern?** This is RESTful design!

---

## ➡️ Next Lesson
[Lesson 3: HTTP Methods Deep Dive](./03-http-methods.md)

