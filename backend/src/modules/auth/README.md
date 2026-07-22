# Authentication Module

The Authentication module is responsible for user identity and access management.

It provides endpoints for user registration, login, and authenticated user retrieval using JSON Web Tokens (JWT).

---

## Responsibilities

- Register new users
- Authenticate existing users
- Hash and verify passwords
- Generate JWT access tokens
- Validate authenticated requests
- Map database entities to API responses

---

## Architecture

```text
Client
   │
   ▼
Routes
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Repository
   │
   ▼
Prisma
   │
   ▼
PostgreSQL
```

Each layer has a single responsibility:

- **Routes** → Register HTTP endpoints.
- **Controller** → Handle HTTP requests and responses.
- **Service** → Implement business rules.
- **Repository** → Access the database through Prisma.
- **Mapper** → Convert database entities into API response objects.
- **Schemas** → Validate incoming requests using Zod.
- **Types** → Define shared authentication-related types.

---

## Folder Structure

```text
auth/
├── controllers/
├── mappers/
├── repositories/
├── schemas/
├── services/
├── auth.routes.ts
├── auth.controller.ts
├── auth.service.ts
├── auth.repository.ts
├── auth.types.ts
├── jwt.types.ts
├── index.ts
└── README.md
```

---

## Endpoints

### Register

```http
POST /auth/register
```

Creates a new user account.

Request:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "accessToken": "...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

### Login

```http
POST /auth/login
```

Authenticates an existing user.

Request:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response:

```json
{
  "accessToken": "...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

### Authenticated User

```http
GET /auth/me
```

Requires:

```http
Authorization: Bearer <accessToken>
```

Returns the currently authenticated user.

---

## Security

- Passwords are hashed using **bcrypt** before being stored.
- Password hashes are never returned by the API.
- JWTs are signed using the application's secret key.
- Authentication failures always return a generic error message to prevent user enumeration.

---

## Future Improvements

- Refresh token support
- Logout endpoint
- Password reset flow
- Email verification
- Role-based authorization (RBAC)
- OAuth providers (GitHub, Google)
- Multi-factor authentication (MFA)

---

## Design Principles

This module follows a layered architecture:

- Single Responsibility Principle
- Dependency Injection
- Repository Pattern
- DTO Mapping
- Schema Validation
- Framework-independent business logic

The goal is to keep business logic isolated from HTTP concerns while making the module easy to extend and test.