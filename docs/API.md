# API Documentation - Community Time Banking System

Complete API reference for the Community Time Banking System backend.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

Tokens are obtained from login/register endpoints and expire in 7 days.

---

## Endpoints

### AUTH - Authentication

#### Register User

```
POST /auth/register
Content-Type: application/json

{
  "username": "string (required, unique)",
  "email": "string (required, unique, valid email)",
  "password": "string (required)",
  "fullName": "string (required)",
  "city": "string (optional)",
  "skillsOffered": "string (optional)"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "userId": 1,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "timeCredits": 10
}
```

#### Login User

```
POST /auth/login
Content-Type: application/json

{
  "email": "string (required)",
  "password": "string (required)"
}

Response: 200 OK
{
  "message": "Login successful",
  "userId": 1,
  "username": "john_doe",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "timeCredits": 10
}
```

---

### USERS - User Management

#### Get User Profile

```
GET /users/profile
Authorization: Bearer <token>

Response: 200 OK
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "fullName": "John Doe",
  "phone": "+1-555-0100",
  "address": "123 Main St",
  "city": "New York",
  "skillsOffered": "teaching, programming",
  "skillsNeeded": "gardening, cooking",
  "bio": "Software developer interested in community service",
  "timeCredits": 15.5,
  "hoursContributed": 5.5,
  "hoursReceived": 2.0,
  "trustScore": 45,
  "isVerified": 1,
  "createdAt": "2026-03-09T10:00:00Z"
}
```

#### Update User Profile

```
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "string (optional)",
  "phone": "string (optional)",
  "address": "string (optional)",
  "city": "string (optional)",
  "skillsOffered": "string (optional)",
  "skillsNeeded": "string (optional)",
  "bio": "string (optional)"
}

Response: 200 OK
{
  "message": "Profile updated successfully"
}
```

#### Get User Statistics

```
GET /users/stats
Authorization: Bearer <token>

Response: 200 OK
{
  "servicesProvided": 5,
  "servicesReceived": 3,
  "totalHoursProvided": 10.5,
  "totalHoursReceived": 6.0,
  "currentTimeCredits": 15.5
}
```

#### Search Users

```
GET /users/search?query=programming&city=New%20York&skillsOffered=teaching
Authorization: Bearer <token>

Query Parameters:
- query: string (searches username, fullName, bio)
- city: string (filters by city)
- skillsOffered: string (filters by offered skills)

Response: 200 OK
[
  {
    "id": 2,
    "username": "jane_smith",
    "fullName": "Jane Smith",
    "city": "New York",
    "skillsOffered": "teaching, writing",
    "bio": "English teacher",
    "timeCredits": 20,
    "trustScore": 60
  },
  ...
]
```

---

### SERVICES - Service Management

#### Get All Services

```
GET /services?category=education&search=programming&limit=20
No authentication required

Query Parameters:
- category: string (filter by category)
- search: string (search in title/description)
- limit: number (default: 20)

Response: 200 OK
[
  {
    "id": 1,
    "userId": 1,
    "title": "Programming Lessons",
    "description": "Learn Python and JavaScript",
    "category": "education",
    "timeCreditsPerHour": 1,
    "availability": "Weekends",
    "maxHoursPerWeek": 5,
    "isActive": 1,
    "fullName": "John Doe",
    "username": "john_doe",
    "createdAt": "2026-03-09T10:00:00Z",
    "updatedAt": "2026-03-09T10:00:00Z"
  },
  ...
]
```

#### Create Service

```
POST /services
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "string (required)",
  "description": "string (required)",
  "category": "string (required)",
  "timeCreditsPerHour": number (optional, default: 1),
  "availability": "string (optional)",
  "maxHoursPerWeek": number (optional)
}

Categories: education, health, repair, cooking, gardening, technology, other

Response: 201 Created
{
  "message": "Service created successfully",
  "serviceId": 5
}
```

#### Get Service Details

```
GET /services/:serviceId
No authentication required

Response: 200 OK
{
  "id": 1,
  "userId": 1,
  "title": "Programming Lessons",
  "description": "Learn Python and JavaScript",
  "category": "education",
  "timeCreditsPerHour": 1,
  "availability": "Weekends",
  "isActive": 1,
  "fullName": "John Doe",
  "username": "john_doe",
  "city": "New York",
  "trustScore": 45
}
```

#### Update Service

```
PUT /services/:serviceId
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "string (optional)",
  "description": "string (optional)",
  "category": "string (optional)",
  "timeCreditsPerHour": number (optional),
  "availability": "string (optional)",
  "maxHoursPerWeek": number (optional),
  "isActive": boolean (optional)
}

Response: 200 OK
{
  "message": "Service updated successfully"
}
```

#### Delete Service

```
DELETE /services/:serviceId
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Service deleted successfully"
}
```

#### Get My Services

```
GET /services/user/my-services
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": 1,
    "userId": 1,
    "title": "Programming Lessons",
    ...
  },
  ...
]
```

---

### TRANSACTIONS - Service Exchange

#### Request Service

```
POST /transactions/request
Authorization: Bearer <token>
Content-Type: application/json

{
  "serviceId": number (required),
  "hoursRequested": number (required),
  "description": "string (optional)",
  "preferredDate": "ISO 8601 datetime (optional)"
}

Response: 201 Created
{
  "message": "Service request created",
  "requestId": 3
}
```

#### Complete Transaction

```
POST /transactions/complete
Authorization: Bearer <token>
Content-Type: application/json

{
  "serviceId": number (required),
  "recipientId": number (required - who receiving the service),
  "hoursWorked": number (required),
  "description": "string (optional)"
}

Response: 201 Created
{
  "message": "Transaction completed successfully",
  "transactionId": 5,
  "timeCreditsTransferred": 5
}
```

#### Get Transaction History

```
GET /transactions/history?limit=20&offset=0
Authorization: Bearer <token>

Query Parameters:
- limit: number (default: 20)
- offset: number (default: 0, for pagination)

Response: 200 OK
[
  {
    "id": 5,
    "serviceId": 1,
    "providerId": 1,
    "recipientId": 2,
    "hoursWorked": 2.5,
    "timeCreditsTransferred": 2.5,
    "status": "completed",
    "description": "Programming lesson",
    "serviceTitle": "Programming Lessons",
    "providerName": "john_doe",
    "recipientName": "jane_smith",
    "createdAt": "2026-03-09T14:00:00Z",
    "completedAt": "2026-03-09T14:00:00Z"
  },
  ...
]
```

#### Get Credit History

```
GET /transactions/credit-history?limit=20&offset=0
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": 10,
    "userId": 1,
    "transactionId": 5,
    "creditsDelta": 2.5,
    "creditType": "earned",
    "description": "Service provided: Programming lesson",
    "balanceBefore": 13,
    "balanceAfter": 15.5,
    "createdAt": "2026-03-09T14:00:00Z"
  },
  ...
]
```

#### Get Transaction Details

```
GET /transactions/:transactionId
Authorization: Bearer <token>

Response: 200 OK
{
  "id": 5,
  "serviceId": 1,
  "providerId": 1,
  "recipientId": 2,
  "hoursWorked": 2.5,
  "timeCreditsTransferred": 2.5,
  "status": "completed",
  "description": "Programming lesson",
  "serviceTitle": "Programming Lessons",
  "providerName": "john_doe",
  "providerFullName": "John Doe",
  "recipientName": "jane_smith",
  "recipientFullName": "Jane Smith",
  "createdAt": "2026-03-09T14:00:00Z",
  "completedAt": "2026-03-09T14:00:00Z"
}
```

---

### DASHBOARD - Analytics & Statistics

#### Get Personal Dashboard Stats

```
GET /dashboard/my-stats
Authorization: Bearer <token>

Response: 200 OK
{
  "timeCredits": 15.5,
  "hoursContributed": 5.5,
  "transactionsCompleted": 5,
  "servicesListed": 2,
  "recentTransactions": [
    {
      "id": 5,
      "serviceTitle": "Programming Lessons",
      "fullName": "Jane Smith",
      "hoursWorked": 2.5,
      "status": "completed",
      "timeCreditsTransferred": 2.5,
      "createdAt": "2026-03-09T14:00:00Z"
    },
    ...
  ],
  "pendingRequests": [
    {
      "id": 1,
      "title": "Gardening Help",
      "fullName": "Bob Johnson",
      "username": "bob_j",
      "hoursRequested": 3,
      "createdAt": "2026-03-09T13:00:00Z"
    },
    ...
  ]
}
```

#### Get System Statistics

```
GET /dashboard/system-stats
No authentication required

Response: 200 OK
{
  "totalUsers": 25,
  "totalServices": 42,
  "completedTransactions": 87,
  "totalHoursExchanged": 215.5,
  "averageTrustScore": 52.8
}
```

#### Get Leaderboard

```
GET /dashboard/leaderboard?type=contributors&limit=10
No authentication required

Query Parameters:
- type: "contributors" | "trust" | "credits" (default: contributors)
- limit: number (default: 10)

Response: 200 OK
[
  {
    "id": 1,
    "username": "john_doe",
    "fullName": "John Doe",
    "hoursContributed": 15.5,
    "trustScore": 72,
    "city": "New York"
  },
  {
    "id": 2,
    "username": "jane_smith",
    "fullName": "Jane Smith",
    "hoursContributed": 12.0,
    "trustScore": 65,
    "city": "Boston"
  },
  ...
]
```

---

## Error Responses

All errors follow this format:

```json
{
  "error": "Error message",
  "status": 400
}
```

### Common Status Codes

- `200 OK` - Success
- `201 Created` - Resource created
- `400 Bad Request` - Invalid input
- `401 Unauthorized` - Missing or invalid token
- `403 Forbidden` - Access denied
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

---

## Rate Limiting

Currently not implemented. To be added in production.

## CORS

Frontend is allowed from any origin (`*`). Configure in production.

---

## Response Codes Reference

| Code | Meaning                                  |
| ---- | ---------------------------------------- |
| 200  | OK - Request succeeded                   |
| 201  | Created - Resource successfully created  |
| 400  | Bad Request - Invalid data               |
| 401  | Unauthorized - Authentication required   |
| 403  | Forbidden - User doesn't have permission |
| 404  | Not Found - Resource doesn't exist       |
| 500  | Server Error                             |

---
