# Dependency Log — ExpensePilot AI

This file tracks major dependencies for the Sprint 0 prototype.

---

## Backend (`backend/requirements.txt`)

| Package | Purpose |
|---------|---------|
| fastapi | HTTP API framework |
| uvicorn[standard] | ASGI server |
| sqlalchemy | Database ORM |
| pydantic | Data validation |
| pydantic-settings | Environment configuration |

---

## Frontend (`frontend/package.json`)

| Package | Purpose |
|---------|---------|
| react | UI library |
| react-dom | React DOM renderer |
| react-router-dom | Client-side routing |
| vite | Build tool and dev server |
| @vitejs/plugin-react | React support for Vite |

---

## Runtime Requirements

| Tool | Minimum Version |
|------|-----------------|
| Python | 3.11+ |
| Node.js | 18+ |

---

## Deferred (Later Sprints)

| Category | Examples |
|----------|----------|
| Testing | pytest, httpx, Vitest |
| Migrations | Alembic |
| Auth | python-jose, passlib |
| Frontend | TypeScript, Tailwind, React Query |
| DevOps | Docker, GitHub Actions |

---

## Last Updated

Sprint 0 — Phase 7 (finalization)
