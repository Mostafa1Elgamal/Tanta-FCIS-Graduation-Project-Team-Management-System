# Tanta FCIS Graduation Project Team Management System

[![CI](https://github.com/Mostafa1Elgamal/Tanta-FCIS-Graduation-Project-Team-Management-System/actions/workflows/ci.yml/badge.svg)](https://github.com/Mostafa1Elgamal/Tanta-FCIS-Graduation-Project-Team-Management-System/actions/workflows/ci.yml)

A full-stack platform that helps students at the Faculty of Computers and Information, Tanta University, form graduation-project teams and work with their supervisors in one place — instead of scattered chats and spreadsheets.

> **Demo status:** the previous Vercel deployment is currently offline, so there is no public live demo at the moment. The app runs locally with the steps below; screenshots will be added with the next deployment.

## My role

I am the **sole contributor** to this repository. I designed and built both sides of the system:

- the **Next.js / TypeScript client** (`client/`) with role-based dashboards, and
- the **Express / MongoDB API** (`src/`) — authentication, authorization, data models, and real-time updates.

## What it does

- **Accounts & roles** — registration and login with JWT authentication and bcrypt password hashing; separate experiences for students, supervisors, and admins.
- **Team formation** — students create and join graduation-project teams.
- **Supervision workflow** — supervisors follow their teams through the project lifecycle.
- **Real-time updates** — Socket.IO pushes changes to connected clients without refreshes.
- **Hardening** — Helmet headers, CORS, rate limiting, and Zod request validation on the API.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend (`client/`) | Next.js 16, React 19, TypeScript, Tailwind CSS, Zustand, TanStack Query, Socket.IO client |
| Backend (`src/`) | Node.js, Express 5, MongoDB (Mongoose), JWT, Socket.IO, Zod, Helmet, express-rate-limit |
| Quality | GitHub Actions CI: API syntax check + unit tests, client typecheck |

## Repository structure

```text
client/          Next.js frontend (see client/.env.example)
src/
  config/        database connection
  controllers/   request handlers
  middleware/    auth, validation, error handling
  models/        Mongoose models
  routes/        API routes
  services/      business logic
  sockets/       Socket.IO handlers
  utils/         shared helpers (JWT)
tests/           unit tests (node:test)
seed.ts          database seed script
```

## Running locally

Prerequisites: Node.js 20+ and a MongoDB database (local or Atlas).

```bash
# 1. API (repository root)
npm install
cp .env.example .env        # then set MONGODB_URI and a real JWT_SECRET
npm run dev                 # API on http://localhost:5000 (default)
npm run seed                # optional: seed demo data

# 2. Client (second terminal)
cd client
npm install
cp .env.example .env.local  # NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev                 # http://localhost:3000
```

Environment variables are documented in [`.env.example`](.env.example) (API) and [`client/.env.example`](client/.env.example) (client). Never commit a real `.env` file.

## Tests & CI

```bash
node --test tests/   # JWT sign/verify unit tests, no database needed
```

GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs on every push to `main` and on pull requests: it syntax-checks the API sources, runs the unit tests, and typechecks the client.

## Roadmap

- [x] `.env.example` files for the API and the client
- [x] Basic unit tests and a CI workflow
- [ ] Redeploy the public demo and add screenshots/GIFs of the main flows
- [ ] API integration tests against a test database


## Live demo

- Frontend: https://vault-teams.vercel.app
- Backend API: https://tanta-vault-api.vercel.app (health: https://tanta-vault-api.vercel.app/)
- Hosting: Vercel Hobby (free, no card) for frontend and Express API; MongoDB Atlas free cluster.
- Note: Socket.IO realtime is not persistent on serverless hosting; REST API is live.
