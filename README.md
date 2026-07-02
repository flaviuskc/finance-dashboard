# 💰 Finance Dashboard

A full-stack personal finance dashboard built to demonstrate modern frontend and backend development practices.

The project showcases a production-ready architecture using **Vue 3**, **Fastify**, **PostgreSQL**, and **Prisma**, with a strong focus on scalability, maintainability, and clean code.

> **Status:** 🚧 Under Development

---

# ✨ Features

## Current

- Monorepo architecture
- Vue 3 + TypeScript frontend
- Fastify backend
- PostgreSQL database
- Prisma ORM
- Docker development environment
- Git hooks with Husky
- Conventional Commits
- ESLint & Prettier

## Planned

- User authentication (JWT)
- Dashboard overview
- Income & expense management
- Categories
- Accounts
- Monthly reports
- Charts and analytics
- Responsive UI
- Unit & Integration tests
- CI/CD pipeline

---

# 🏗️ Architecture

```mermaid
flowchart TD

    A[Vue 3 + Vite + Pinia]
    B[Axios HTTP Client]
    C[Fastify REST API]

    D[Authentication]
    E[Validation]
    F[Business Logic]

    G[Repository Layer]
    H[Prisma ORM]
    I[(PostgreSQL)]

    A --> B
    B --> C

    C --> D
    C --> E
    C --> F

    D --> G
    E --> G
    F --> G

    G --> H
    H --> I
```

---

# 📁 Project Structure

```text
finance-dashboard/
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── plugins/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── accounts/
│   │   │   ├── categories/
│   │   │   ├── transactions/
│   │   │   └── dashboard/
│   │   │
│   │   ├── shared/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   └── package.json
│
├── shared/
│
├── docker-compose.yml
├── README.md
└── package.json
```

---

# 🛠️ Tech Stack

| Layer | Technology |
|--------|------------|
| Frontend | Vue 3 |
| Language | TypeScript |
| Build Tool | Vite |
| State Management | Pinia |
| Routing | Vue Router |
| Backend | Fastify |
| ORM | Prisma |
| Database | PostgreSQL |
| Validation | Zod |
| Authentication | JWT |
| HTTP Client | Axios |
| Containerization | Docker |
| Testing | Vitest |
| Linting | ESLint |
| Formatting | Prettier |

---

# 🚀 Getting Started

## Clone the repository

```bash
git clone git@github.com:flaviuskc/finance-dashboard.git
```

```bash
cd finance-dashboard
```

---

## Install dependencies

```bash
npm install
```

---

## Start PostgreSQL

```bash
docker compose up -d
```

---

## Run the backend

```bash
cd backend

npm run dev
```

---

## Run the frontend

```bash
cd frontend

npm run dev
```

---

# 📌 Roadmap

- [x] Project setup
- [x] Git workflow
- [ ] Backend foundation
- [ ] Database
- [ ] Authentication
- [ ] Accounts
- [ ] Categories
- [ ] Transactions
- [ ] Dashboard
- [ ] Charts
- [ ] Tests
- [ ] Docker production
- [ ] CI/CD

---

# 📖 Development Workflow

This project follows professional development practices:

- Git Flow
- Feature branches
- Pull Requests
- Conventional Commits
- Husky Git Hooks
- Commitlint
- ESLint
- Prettier

Example:

```text
feat(auth): implement jwt authentication

fix(api): validate refresh token

refactor(transactions): simplify repository

docs: update installation guide
```

---

# 🎯 Project Goals

Besides delivering a complete personal finance application, this project aims to demonstrate knowledge of:

- Modern Vue architecture
- REST API design
- Fastify best practices
- PostgreSQL data modeling
- Prisma ORM
- Authentication & Authorization
- Clean Architecture principles
- Feature-based project organization
- Dockerized development
- Automated code quality
- Testing strategies
- CI/CD workflows

---

# 📄 License

This project is licensed under the MIT License.