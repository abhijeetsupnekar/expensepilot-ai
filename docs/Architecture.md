# ExpensePilot AI — Architecture

**Tagline:** Track Smart. Spend Smarter.

This document describes the system design for Sprint 0. It is written for the Enterprise AI Software Engineering Bootcamp and prioritizes clarity over complexity.

---

## 1. Overview

ExpensePilot AI is a full-stack web application that helps users manage personal expenses and recurring subscriptions.

**Sprint 0 goal:** Deliver a working local prototype with five core features:

1. Expense management
2. Subscription management
3. Dashboard summary
4. Currency conversion (static rates)
5. Upcoming renewal tracking

---

## 2. Technology Stack

| Layer    | Technology | Purpose                          |
|----------|------------|----------------------------------|
| Backend  | FastAPI    | HTTP API and routing             |
| Backend  | SQLAlchemy | Database ORM                     |
| Backend  | SQLite     | Local file-based database        |
| Backend  | Pydantic   | Request/response validation      |
| Frontend | React      | User interface                   |
| Frontend | Vite       | Build tool and dev server        |
| Frontend | JavaScript | Application language (not TS)    |
| Frontend | Plain CSS  | Styling (no framework)           |

---

## 3. System Context

```
┌─────────────┐       HTTP/JSON        ┌─────────────┐       SQL        ┌──────────┐
│   Browser   │  ◄──────────────────►  │   FastAPI   │  ◄───────────►  │  SQLite  │
│  React SPA  │                      │   Backend   │                  │    DB    │
└─────────────┘                      └─────────────┘                  └──────────┘
```

**Sprint 0 characteristics:**

- Single-user, local-only prototype
- No authentication or external services
- Database tables created via SQLAlchemy `create_all()` on startup

---

## 4. Backend Architecture

### 4.1 Layered Design

```
Request
   │
   ▼
┌──────────┐
│  Routers │  HTTP endpoints — receive requests, return responses
└────┬─────┘
     │
     ▼
┌──────────┐
│ Services │  Business logic — rules, calculations, orchestration
└────┬─────┘
     │
     ▼
┌──────────────┐
│ Repositories │  Data access — CRUD queries against the database
└────┬─────────┘
     │
     ▼
┌──────────┐
│  Models  │  SQLAlchemy table definitions
└──────────┘

Pydantic Schemas — used by Routers for input validation and output serialization
```

### 4.2 Layer Responsibilities

| Layer          | Responsibility                                      | Knows About        | Does NOT Know About |
|----------------|-----------------------------------------------------|--------------------|---------------------|
| **Routers**    | HTTP handling, status codes, calling services       | Schemas, Services  | SQL, business rules |
| **Schemas**    | Validate and shape data in/out of the API           | Field types, rules | Database, HTTP      |
| **Services**   | Business rules, calculations, orchestration         | Repositories       | HTTP details        |
| **Repositories** | Database reads and writes                         | Models, Sessions   | HTTP, business rules|
| **Models**     | Table structure and column definitions              | SQLAlchemy         | Everything else     |

### 4.3 Request Flow Example

Creating an expense:

```
1. POST /api/expenses  →  Router receives JSON body
2. Router validates body using ExpenseCreate schema
3. Router calls expense_service.create_expense(data)
4. Service applies business rules (if any)
5. Service calls expense_repository.create(db, expense)
6. Repository saves Expense model to SQLite
7. Repository returns the model
8. Service returns the model
9. Router converts model to ExpenseRead schema
10. Router returns 201 response
```

### 4.4 API Endpoints

| Method | Endpoint                      | Description                    |
|--------|-------------------------------|--------------------------------|
| GET    | `/health`                     | Health check                   |
| GET    | `/api/expenses`               | List all expenses              |
| POST   | `/api/expenses`               | Create expense                 |
| GET    | `/api/expenses/{id}`          | Get one expense                |
| PUT    | `/api/expenses/{id}`          | Update expense                 |
| DELETE | `/api/expenses/{id}`          | Delete expense                 |
| GET    | `/api/subscriptions`          | List all subscriptions         |
| POST   | `/api/subscriptions`          | Create subscription            |
| GET    | `/api/subscriptions/{id}`     | Get one subscription           |
| PUT    | `/api/subscriptions/{id}`     | Update subscription            |
| DELETE | `/api/subscriptions/{id}`     | Delete subscription            |
| GET    | `/api/subscriptions/renewals` | Upcoming renewals (30 days)    |
| GET    | `/api/dashboard`              | Monthly totals and summary     |
| GET    | `/api/settings`               | Get display currency           |
| PUT    | `/api/settings`               | Set display currency           |
| GET    | `/api/currency/rates`         | Return exchange rate table     |

---

## 5. Frontend Architecture

### 5.1 Layered Design

```
┌──────────┐
│  Pages   │  One screen per route — compose components, manage page state
└────┬─────┘
     │
     ▼
┌──────────────┐
│  Components  │  Reusable UI — forms, lists, layout
└────┬─────────┘
     │
     ▼
┌──────────┐
│ API Client│  Central fetch wrapper — all backend calls go here
└────┬─────┘
     │
     ▼
┌──────────┐
│  Utils   │  Pure helpers — currency formatting, date formatting
└──────────┘
```

### 5.2 Pages

| Page            | Route            | Purpose                              |
|-----------------|------------------|--------------------------------------|
| Dashboard       | `/`              | Monthly summary, currency selector   |
| Expenses        | `/expenses`      | Expense list and form                |
| Subscriptions   | `/subscriptions` | Subscription list and form           |
| Renewals        | `/renewals`      | Upcoming renewals within 30 days     |

### 5.3 State Management

Sprint 0 uses React built-in hooks only:

- `useState` — component-level state
- `useEffect` — fetch data on mount

No global state library. No React Query.

---

## 6. Data Model

### 6.1 Entity Relationship

```
┌─────────────────────┐       ┌─────────────────────────┐
│      Expense        │       │      Subscription       │
├─────────────────────┤       ├─────────────────────────┤
│ id (PK)             │       │ id (PK)                 │
│ amount              │       │ name                    │
│ currency            │       │ amount                  │
│ expense_date        │       │ currency                │
│ category            │       │ billing_cycle           │
│ description         │       │ start_date              │
└─────────────────────┘       │ next_renewal_date       │
                              └─────────────────────────┘

┌─────────────────────┐
│     AppSetting      │
├─────────────────────┤
│ key (PK)            │
│ value               │
└─────────────────────┘
```

### 6.2 Field Notes

- **Amounts** — stored as numeric (Float); never as strings
- **Dates** — stored and transmitted as ISO 8601 (`YYYY-MM-DD`)
- **Categories** — fixed string list: Food, Transport, Utilities, Entertainment, Health, Shopping, Other
- **Billing cycles** — `monthly` or `yearly`
- **AppSetting** — stores `display_currency` (e.g., USD); avoids a User model in Sprint 0

---

## 7. Business Logic

### 7.1 Renewal Date Calculation

When a subscription is created or updated, the service calculates the next renewal date:

```
monthly → advance start_date by N months until the date is in the future
yearly  → advance start_date by N years  until the date is in the future
```

### 7.2 Monthly Subscription Cost (Dashboard)

```
monthly subscription → amount as-is
yearly subscription  → amount / 12
```

### 7.3 Currency Conversion

```
converted_amount = original_amount × rate[from_currency][to_currency]
```

Sprint 0 uses a static rate table defined in `currency_service.py`.

Supported currencies: **USD**, **EUR**, **GBP**, **INR**.

---

## 8. Project Folder Structure

```
ExpensePilot-A/
│
├── README.md
├── .gitignore
├── .env.example
│
├── docs/
│   ├── Architecture.md
│   └── Sprint-0.md
│
├── backend/
│   ├── requirements.txt
│   └── app/
│       ├── main.py
│       ├── config.py
│       ├── database.py
│       │
│       ├── models/
│       │   ├── expense.py
│       │   ├── subscription.py
│       │   └── setting.py
│       │
│       ├── schemas/
│       │   ├── expense.py
│       │   ├── subscription.py
│       │   ├── dashboard.py
│       │   └── setting.py
│       │
│       ├── repositories/
│       │   ├── expense_repository.py
│       │   ├── subscription_repository.py
│       │   └── setting_repository.py
│       │
│       ├── services/
│       │   ├── expense_service.py
│       │   ├── subscription_service.py
│       │   ├── dashboard_service.py
│       │   └── currency_service.py
│       │
│       └── routers/
│           ├── expenses.py
│           ├── subscriptions.py
│           ├── dashboard.py
│           ├── settings.py
│           └── currency.py
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        │
        ├── api/
        │   └── client.js
        │
        ├── pages/
        │   ├── Dashboard.jsx
        │   ├── Expenses.jsx
        │   ├── Subscriptions.jsx
        │   └── Renewals.jsx
        │
        ├── components/
        │   ├── Layout.jsx
        │   ├── ExpenseForm.jsx
        │   ├── ExpenseList.jsx
        │   ├── SubscriptionForm.jsx
        │   ├── SubscriptionList.jsx
        │   ├── RenewalsList.jsx
        │   └── CurrencySelector.jsx
        │
        └── utils/
            ├── formatCurrency.js
            └── formatDate.js
```

---

## 9. Assumptions

| #  | Assumption |
|----|------------|
| A1 | Single user, single machine — local prototype only |
| A2 | No authentication — all endpoints are open |
| A3 | SQLite is sufficient for Sprint 0 |
| A4 | Tables created via `create_all()` — schema changes require deleting the DB file |
| A5 | Exchange rates are static and hardcoded |
| A6 | Categories are a fixed dropdown list, not a separate table |
| A7 | Billing cycles limited to monthly and yearly |
| A8 | JavaScript frontend (not TypeScript) |
| A9 | Plain CSS (no Tailwind or component library) |
| A10 | Desktop-first UI |

---

## 10. Deferred Features

See [Sprint-0.md](Sprint-0.md) for the full deferred features list and future sprint roadmap.

| Category              | Examples                              | Planned Sprint |
|-----------------------|---------------------------------------|----------------|
| Security & Identity   | Auth, JWT, user-scoped data           | Sprint 2       |
| Data & Backend Quality| Alembic, pytest, logging, middleware  | Sprint 3       |
| Frontend Enhancements | TypeScript, Tailwind, React Query     | Sprint 3–4     |
| Infrastructure        | Docker, CI/CD, PostgreSQL             | Sprint 5       |

---

## 11. Design Principles

1. **One file, one responsibility** — each module does one thing
2. **Layers don't skip** — routers never talk directly to repositories
3. **Teach by reading** — a student can trace any feature top to bottom
4. **Defer, don't pre-build** — no code for features not in the current sprint
5. **Refactor-friendly** — Sprint 0 code will be changed in later sprints on purpose
