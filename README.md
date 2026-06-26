# ExpensePilot AI

**Track Smart. Spend Smarter.**

A full-stack web application for managing personal expenses and recurring subscriptions.

---

## Tech Stack

| Layer    | Technologies                          |
|----------|---------------------------------------|
| Backend  | FastAPI, SQLAlchemy, SQLite, Pydantic |
| Frontend | React, Vite (JavaScript)              |

---

## Project Structure

```
ExpensePilot-A/
├── backend/          # FastAPI application
│   └── app/
│       ├── models/       # SQLAlchemy database models
│       ├── schemas/      # Pydantic request/response schemas
│       ├── repositories/ # Data access layer
│       ├── services/     # Business logic
│       └── routers/      # HTTP endpoints
├── frontend/         # React + Vite application
│   └── src/
│       ├── api/          # Backend API client
│       ├── pages/        # Route-level screens
│       ├── components/   # Reusable UI components
│       └── utils/        # Formatting helpers
└── docs/             # Architecture and sprint documentation
```

---

## Prerequisites

- Python 3.11+
- Node.js 18+

---

## Getting Started

> **Sprint 0 — Phase 1:** Project scaffold only. Backend and frontend setup instructions will be added in Phase 2.

### 1. Clone and configure

```bash
cp .env.example .env
```

### 2. Backend (coming in Phase 2)

```bash
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS / Linux

pip install -r backend/requirements.txt
uvicorn app.main:app --reload --app-dir backend
```

### 3. Frontend (coming in Phase 2)

```bash
cd frontend
npm install
npm run dev
```

---

## Documentation

- [Architecture](docs/Architecture.md) — system design and layer responsibilities
- [Sprint 0](docs/Sprint-0.md) — Sprint 0 scope, stories, and definition of done

---

## Sprint 0 Scope

Sprint 0 delivers a **local, single-user prototype** with:

- Expense management (CRUD)
- Subscription management (CRUD)
- Dashboard summary
- Currency conversion (static rates)
- Upcoming renewal tracking

Authentication, testing, Docker, and other enterprise features are deferred to later sprints.

---

## License

Private — Enterprise AI Software Engineering Bootcamp
