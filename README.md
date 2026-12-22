# Tanta FCIS Graduation Project Team Management System

[![CI](https://github.com/Mostafa1Elgamal/Tanta-FCIS-Graduation-Project-Team-Management-System/actions/workflows/ci.yml/badge.svg)](https://github.com/Mostafa1Elgamal/Tanta-FCIS-Graduation-Project-Team-Management-System/actions/workflows/ci.yml)

A full-stack platform that helps students at the Faculty of Computers and Information, Tanta University, form graduation-project teams and work with their supervisors in one place — instead of scattered chats and spreadsheets.

## Live demo

- **Live app:** https://vault-teams.vercel.app
- **API:** https://tanta-vault-api.vercel.app

The live app opens on a sign-in screen; the API root returns a health/status response.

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
npm run dev                 # client on http://localhost:3000
```

## Testing

```bash
npm test                    # API unit tests (node:test)
cd client && npx tsc --noEmit   # client typecheck
```

Both run in CI on every push and pull request to `main`.

## Environment variables

See `.env.example` (API) and `client/.env.example` (client). Never commit a real `.env` file.

## Roadmap

- [x] Redeploy a public demo (client + API) and link it here
- [ ] Add screenshots / a short demo GIF
- [ ] Document the REST API endpoints
- [ ] End-to-end tests for the team-formation flow
- [ ] Docker setup for one-command local development

## License

No license specified yet — all rights reserved by the author.
