# ExpensePilot AI

**Track Smart. Spend Smarter.**

A full-stack web application for managing personal expenses, categories, and budgets.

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
│       ├── context/      # Shared React context (currency)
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

### 1. Configure environment

```bash
cp .env.example .env
```

### 2. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS / Linux

pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs at **http://localhost:8000**  
API docs at **http://localhost:8000/docs**

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:5173**

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET/POST | `/api/categories` | List / create categories |
| GET/PUT/DELETE | `/api/categories/{id}` | Category CRUD |
| GET/POST | `/api/expenses` | List / create expenses |
| GET/PUT/DELETE | `/api/expenses/{id}` | Expense CRUD |
| GET/POST | `/api/budgets` | List / create budgets |
| GET/PUT/DELETE | `/api/budgets/{id}` | Budget CRUD |
| GET | `/api/dashboard` | Monthly summary (`?display_currency=USD`) |
| GET | `/api/currency/rates` | Static exchange rates |

---

## Sprint 0 Features

- Category, expense, and budget management (full CRUD)
- Default categories seeded on first startup
- Dashboard with monthly spending and budget progress
- Display currency selector with static conversion rates
- Layered backend architecture (routers → services → repositories → models)

Authentication, testing, Docker, and other enterprise features are deferred to later sprints.

---

## Documentation

- [Architecture](docs/Architecture.md) — system design and layer responsibilities
- [Sprint 0](docs/Sprint-0.md) — sprint scope and phase breakdown
- [Dependency Log](docs/Dependency-Log.md) — project dependencies

---

## License

Private — Enterprise AI Software Engineering Bootcamp
