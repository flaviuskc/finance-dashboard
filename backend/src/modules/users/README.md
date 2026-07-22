# Users Module

## Purpose

The Users module is responsible for managing user-related operations after authentication.

Unlike the Auth module, which handles identity verification and session management, this module focuses on user data and profile information.

---

## Responsibilities

- Retrieve the authenticated user's profile.
- Update user information (future).
- Change password (future).
- Manage user settings and preferences (future).

---

## Current Endpoints

### GET /users/me

Returns the profile of the currently authenticated user.

**Authentication**

Requires a valid JWT access token.

**Headers**

```http
Authorization: Bearer <access_token>
```

**Response**

```json
{
  "id": "8d642c0d-3f70-436e-822f-e2fc9c03a0f4",
  "name": "Antonio",
  "email": "antonio@example.com"
}
```

---

## Architecture

```
Request
    │
    ▼
Users Route
    │
    ▼
Users Controller
    │
    ▼
Users Service
    │
    ▼
Users Repository
    │
    ▼
Prisma
    │
    ▼
PostgreSQL
```

### Route

Defines the HTTP endpoints and applies authentication middleware.

### Controller

Handles HTTP requests and responses, delegating business logic to the service layer.

### Service

Contains the business rules for user-related operations.

### Repository

Responsible for all database interactions through Prisma.

---

## Security

All endpoints in this module require authentication using the `fastify.authenticate` middleware.

The authenticated user's identifier is obtained from the validated JWT payload (`request.user.sub`), ensuring users can only access their own information.

Sensitive fields such as password hashes or future refresh tokens must never be exposed by the API. Responses should always be mapped to dedicated DTOs before being returned to the client.

---

## Future Improvements

- Update profile (`PATCH /users/me`)
- Change password (`PATCH /users/me/password`)
- Delete account (`DELETE /users/me`)
- Upload profile avatar
- Response DTOs and mappers
- Response validation schemas
- Role-based authorization (Admin/User)