# 📚 Lesson 1: What is an API?

## Learning Objectives
By the end of this lesson, you will be able to:
- Define what an API is in simple terms
- Explain why APIs are important in modern software
- Identify real-world examples of APIs
- Understand the client-server model

---

## 🎯 The Restaurant Analogy

Imagine you're at a restaurant:
- **You** (the client) want food
- **The Kitchen** (the server) makes food
- **The Waiter** (the API) takes your order and brings your food

You don't go into the kitchen yourself. You use the waiter as an **interface** to communicate with the kitchen.

**API = Application Programming Interface**

Just like a waiter, an API:
1. Takes requests from clients
2. Communicates with the server/backend
3. Returns responses to the client

---

## 🔧 Technical Definition

An **API (Application Programming Interface)** is a set of rules and protocols that allows different software applications to communicate with each other.

### Key Components:
| Component | Description | Example |
|-----------|-------------|---------|
| **Endpoint** | URL where API is accessed | `https://api.weather.com/current` |
| **Request** | What you send to the API | "Get weather for New York" |
| **Response** | What API sends back | `{"temp": 72, "condition": "sunny"}` |
| **Method** | Type of operation | GET, POST, PUT, DELETE |

---

## 🌍 Real-World API Examples

### 1. Weather Apps
- Your phone's weather app doesn't measure temperature
- It calls a Weather API to get current conditions
- API returns: temperature, humidity, forecast

### 2. Social Media Login
- "Login with Google" buttons use Google's API
- Your app asks Google: "Is this user valid?"
- Google responds with user information

### 3. Payment Processing
- Online stores use Stripe/PayPal APIs
- Store sends: "Charge $50 to card ending 4242"
- API processes payment and returns: success/failure

### 4. Maps and Navigation
- Apps embed Google Maps using Maps API
- Request: "Show map centered on Austin, TX"
- Response: Interactive map data

---

## 🏗️ The Client-Server Model

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   CLIENT                   API                SERVER    │
│   (Your App)              (Waiter)          (Database)  │
│                                                         │
│   ┌─────────┐    Request    ┌─────┐         ┌────────┐ │
│   │  📱    │ ───────────▶  │ API │ ──────▶ │   🗄️   │ │
│   │ Mobile │               │     │         │ Database│ │
│   │  App   │ ◀───────────  │     │ ◀────── │        │ │
│   └─────────┘   Response    └─────┘         └────────┘ │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

## ✅ Knowledge Check

Answer these questions before moving on:

1. **What does API stand for?**
   <details>
   <summary>Click to reveal</summary>
   Application Programming Interface
   </details>

2. **In the restaurant analogy, what does the waiter represent?**
   <details>
   <summary>Click to reveal</summary>
   The API - it's the intermediary between client (you) and server (kitchen)
   </details>

3. **Name three real-world applications that use APIs:**
   <details>
   <summary>Click to reveal</summary>
   Weather apps, social login, payment processing, maps, ride-sharing, etc.
   </details>

---

## 📝 Hands-on Exercise

Open Postman and complete this exercise:

1. **Create a new request**
2. **Set method to GET**
3. **Enter URL:** `https://jsonplaceholder.typicode.com/posts/1`
4. **Click Send**
5. **Observe the response**

### What You Should See:
```json
{
  "userId": 1,
  "id": 1,
  "title": "sunt aut facere...",
  "body": "quia et suscipit..."
}
```

🎉 **Congratulations!** You just made your first API call!

---

## 📖 Key Takeaways

1. APIs allow applications to communicate
2. You don't need to know HOW the server works, just HOW to call it
3. APIs use standardized formats (usually JSON)
4. APIs are everywhere in modern software

---

## ➡️ Next Lesson
[Lesson 2: Understanding REST Architecture](./02-rest-architecture.md)

