# Finance Dashboard

A full-stack personal finance application built to demonstrate modern backend architecture using **Node.js**, **Fastify**, **PostgreSQL**, and **Vue 3**.

The goal of this project is not only to provide a clean user experience but also to showcase production-ready backend patterns such as layered architecture, validation, authentication, database modeling, testing, and Docker-based development.


                         Frontend
                  Vue 3 + Vite + Pinia
                            │
                     Axios HTTP Client
                            │
                 REST API (Fastify)
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
 Authentication       Validation          Business Logic
        │                   │                   │
        └───────────────────┼───────────────────┘
                            │
                    Repository Layer
                            │
                        Prisma ORM
                            │
                       PostgreSQL

---

## Tech Stack

### Frontend

* Vue 3
* Vite
* TypeScript
* Pinia
* Vue Router
* Axios
* Tailwind CSS

### Backend

* Fastify
* TypeScript
* Prisma ORM
* PostgreSQL
* Zod
* JWT Authentication

### Development

* Docker & Docker Compose
* ESLint
* Prettier
* Vitest
* GitHub Actions

---

# Features

## Authentication

* User registration
* User login
* JWT authentication
* Protected API routes

## Accounts

* Create multiple accounts
* Update balances
* Delete accounts

Examples:

* Checking
* Savings
* Cash
* Credit Card

## Categories

Manage custom income and expense categories.

Examples:

* Salary
* Food
* Transport
* Shopping
* Investments

## Transactions

* Create income
* Create expenses
* Edit transactions
* Delete transactions
* Search
* Pagination
* Filtering

## Dashboard

* Current balance
* Monthly income
* Monthly expenses
* Expense breakdown by category
* Recent transactions

---

## Project Structure

```text
finance-dashboard/
│
├── frontend/                    # Vue 3 application
│   ├── src/
│   │   ├── api/                 # Axios clients
│   │   ├── assets/
│   │   ├── components/          # Shared UI components
│   │   ├── composables/         # Reusable Vue composables
│   │   ├── layouts/
│   │   ├── modules/             # Feature modules
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── accounts/
│   │   │   ├── categories/
│   │   │   └── transactions/
│   │   ├── router/
│   │   ├── stores/
│   │   ├── types/
│   │   └── utils/
│   └── package.json
│
├── backend/                     # Fastify API
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── plugins/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── accounts/
│   │   │   ├── categories/
│   │   │   ├── transactions/
│   │   │   └── dashboard/
│   │   ├── lib/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── tests/
│   └── package.json
│
├── shared/                      # Shared types/constants
│
├── docker/
│
├── docker-compose.yml
│
├── package.json                 # Workspace configuration
│
└── README.md
```

### Backend Module Structure

Every backend feature follows the same architecture.

```text
modules/
└── transactions/
    ├── transaction.routes.ts
    ├── transaction.controller.ts
    ├── transaction.service.ts
    ├── transaction.repository.ts
    ├── transaction.schema.ts
    ├── transaction.types.ts
    └── index.ts
```

### Layer Responsibilities

```text
HTTP Request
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
 Prisma ORM
      │
      ▼
 PostgreSQL
```

| Layer      | Responsibility                       |
| ---------- | ------------------------------------ |
| Routes     | Register API endpoints               |
| Controller | Handle HTTP request/response         |
| Service    | Business rules and application logic |
| Repository | Database access through Prisma       |
| Prisma     | ORM and query generation             |
| PostgreSQL | Data persistence                     |

```
```


# Architecture

```
Vue

↓

REST API

↓

Fastify

↓

Business Logic

↓

Repository

↓

Prisma ORM

↓

PostgreSQL
```

Business rules live in the Service layer.

Database access lives in the Repository layer.

Controllers are responsible only for handling HTTP requests and responses.

---

# Database

Core entities

* User
* Account
* Category
* Transaction

Relationships

```
User

├── Accounts

├── Categories

└── Transactions
```

---

# Running the project

Install dependencies

```bash
npm install
```

Start PostgreSQL

```bash
docker compose up -d
```

Run database migrations

```bash
npm run prisma:migrate
```

Start backend

```bash
npm run dev
```

Start frontend

```bash
npm run dev
```

---

# Future Improvements

* Budget planning
* Savings goals
* CSV import/export
* Recurring transactions
* Notifications
* Multi-currency support
* Email verification
* OAuth login
* Audit log
* Reports export (PDF/Excel)

---

# Learning Goals

This project was created to strengthen backend development skills and demonstrate knowledge of:

* REST API design
* Authentication & Authorization
* Relational database modeling
* SQL through Prisma ORM
* Layered architecture
* Validation
* Error handling
* Testing
* Docker
* CI/CD

---

# License

MIT
