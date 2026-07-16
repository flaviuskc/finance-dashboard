# 💰 Finance Dashboard

![Vue](https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs)
![Fastify](https://img.shields.io/badge/Fastify-5-black?logo=fastify)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-336791?logo=postgresql)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker)

A full-stack personal finance dashboard built to demonstrate modern frontend and backend development practices.

The project showcases a production-ready architecture using **Vue 3**, **Fastify**, **PostgreSQL**, and **Prisma**, with a strong focus on scalability, maintainability, and clean code.

> **Status:** 🚧 Under Development

---

# ✨ Features

## Implemented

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
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── plugins/
│   │   ├── modules/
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

| Category | Stack |
|--------|------------|
| Frontend | Vue 3, TypeScript, Vite |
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
| Code Quality | ESLint, Prettier, Husky, Commitlint

---

# 🚀 Getting Started

## Prerequisites

Before starting, make sure you have installed:

- Node.js 26+
- Docker Desktop
- Git

---

## Clone the repository

```bash
git clone git@github.com:flaviuskc/finance-dashboard.git

cd finance-dashboard
```

---

## Install dependencies

```bash
npm install
```

---

## Configure environment variables

Create the environment file:

```text
backend/.env
```

Example:

```env
PORT=3000

DATABASE_URL="postgresql://postgres:postgres@localhost:5432/finance_dashboard"
JWT_SECRET="your-secret-key"
```

---

## Start PostgreSQL

```bash
docker compose up -d
```

---

## Run the application

```bash
npm run dev
```

This command starts both:

- Frontend (Vite)
- Backend (Fastify)

---

Open:

Frontend

```text
http://localhost:5173
```

Backend

```text
http://localhost:3000
```

Health Check

```text
http://localhost:3000/health
```

---

# 📌 Roadmap

- [x] Project setup
- [x] Git workflow
- [x] Backend foundation
- [x] Database modeling
- [ ] Authentication
- [ ] Accounts
- [ ] Categories
- [ ] Transactions
- [ ] Dashboard
- [ ] Charts
- [ ] Tests
- [ ] CI/CD
- [ ] Deployment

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