# Sprint 0 — Working Prototype

**Project:** ExpensePilot AI  
**Duration:** 1 week  
**Goal:** Deliver a locally runnable full-stack prototype with all five core features.

---

## Sprint Goal

Build an end-to-end application where a user can:

1. Create, view, edit, and delete **expenses**
2. Create, view, edit, and delete **subscriptions**
3. See a **dashboard** with monthly spending summary
4. Switch **display currency** and see converted amounts
5. View **upcoming renewals** within the next 30 days

---

## In Scope

### Backend

- FastAPI application with layered architecture
- SQLAlchemy models for Expense, Subscription, and AppSetting
- Pydantic schemas for validation
- Repository layer for data access
- Service layer for business logic
- REST API endpoints (see Architecture.md)
- SQLite database with `create_all()` on startup
- Static currency conversion rates
- Renewal date calculation

### Frontend

- React + Vite (JavaScript)
- React Router for navigation
- Plain CSS styling
- Pages: Dashboard, Expenses, Subscriptions, Renewals
- API client using native `fetch`
- Currency selector component

---

## Out of Scope

The following are **explicitly excluded** from Sprint 0:

| Category | Excluded Items |
|----------|----------------|
| Security | Authentication, authorization, JWT, password hashing |
| Infrastructure | Docker, CI/CD, Alembic |
| Quality | Testing (pytest), structured logging, exception middleware |
| Frontend tooling | TypeScript, Tailwind, React Query |
| Product extras | Charts, filters, search, pagination, export, AI features |

---

## User Stories

| ID   | Story | Points |
|------|-------|--------|
| S0-1 | Project bootstrap — folder structure, config files, docs | 1 |
| S0-2 | Backend foundation — FastAPI app, SQLite, CORS, `/health` | 2 |
| S0-3 | Expense backend — model, schema, repository, service, router (CRUD) | 3 |
| S0-4 | Subscription backend — model, schema, repository, service, router (CRUD + renewal) | 3 |
| S0-5 | Dashboard, settings, and currency backend | 2 |
| S0-6 | Frontend foundation — Vite + React, Router, Layout, API client | 2 |
| S0-7 | Expenses page — form, list, edit, delete | 3 |
| S0-8 | Subscriptions page — form, list, edit, delete | 3 |
| S0-9 | Dashboard page — summary cards, currency selector | 2 |
| S0-10 | Renewals page — upcoming renewals list | 2 |

**Total:** 23 story points

---

## Definition of Done

- [ ] Backend runs at `http://localhost:8000`
- [ ] OpenAPI docs accessible at `http://localhost:8000/docs`
- [ ] Frontend runs at `http://localhost:5173`
- [ ] Expense CRUD works through the UI
- [ ] Subscription CRUD works through the UI
- [ ] Dashboard shows current-month expense total
- [ ] Dashboard shows subscription count and monthly cost
- [ ] Currency selector converts displayed amounts
- [ ] Renewals page lists subscriptions due within 30 days
- [ ] README documents setup and run instructions
- [ ] Code follows the layered architecture in Architecture.md

---

## Suggested Daily Plan

| Day | Focus | Stories |
|-----|-------|---------|
| Day 1 | Project setup, backend foundation | S0-1, S0-2 |
| Day 2 | Expense API | S0-3 |
| Day 3 | Subscription, dashboard, settings APIs | S0-4, S0-5 |
| Day 4 | Frontend shell + expenses page | S0-6, S0-7 |
| Day 5 | Subscriptions, dashboard, renewals | S0-8, S0-9, S0-10 |

---

## Functional Requirements

### Expense Management

| ID     | Requirement | Priority |
|--------|-------------|----------|
| FR-E01 | Create expense (amount, currency, date, category, description) | P0 |
| FR-E02 | View list of all expenses | P0 |
| FR-E03 | Edit an expense | P0 |
| FR-E04 | Delete an expense | P0 |

**Categories:** Food, Transport, Utilities, Entertainment, Health, Shopping, Other

### Subscription Management

| ID     | Requirement | Priority |
|--------|-------------|----------|
| FR-S01 | Create subscription (name, amount, currency, billing cycle, start date) | P0 |
| FR-S02 | View list of all subscriptions | P0 |
| FR-S03 | Edit a subscription | P0 |
| FR-S04 | Delete a subscription | P0 |
| FR-S05 | Billing cycles: monthly, yearly | P0 |
| FR-S06 | Calculate and store next renewal date | P0 |

### Dashboard

| ID     | Requirement | Priority |
|--------|-------------|----------|
| FR-D01 | Show total expenses for current calendar month | P0 |
| FR-D02 | Show count of active subscriptions | P0 |
| FR-D03 | Show combined monthly subscription cost | P0 |
| FR-D04 | Navigation to all pages | P0 |

### Currency Conversion

| ID     | Requirement | Priority |
|--------|-------------|----------|
| FR-C01 | Select display currency (USD, EUR, GBP, INR) | P0 |
| FR-C02 | Store amounts in original currency | P0 |
| FR-C03 | Display converted amounts using static rates | P0 |

### Upcoming Renewals

| ID     | Requirement | Priority |
|--------|-------------|----------|
| FR-R01 | View renewals within next 30 days | P0 |
| FR-R02 | Show name, converted amount, and date | P0 |
| FR-R03 | Sort by date ascending | P0 |

---

## Assumptions

| #  | Assumption |
|----|------------|
| A1 | Single user, local machine — no concurrent access |
| A2 | No login required — all endpoints are public |
| A3 | SQLite file created automatically on first backend start |
| A4 | Schema changes in Sprint 0 = delete DB file and restart |
| A5 | Exchange rates are hardcoded, not live |
| A6 | Python 3.11+ and Node 18+ available locally |

---

## Deferred Features

Features planned for future bootcamp sprints:

### Sprint 1 — UX & Validation

- Form validation improvements
- Empty states and loading indicators
- Expense date-range filter
- Weekly and quarterly billing cycles

### Sprint 2 — Identity & Security

- User model, registration, login
- JWT authentication
- Per-user data isolation

### Sprint 3 — Engineering Quality

- Alembic migrations
- pytest test suite
- TypeScript frontend migration
- Live currency API
- Dashboard charts

### Sprint 4 — Modern Frontend

- Tailwind CSS
- React Query
- Search, pagination, custom categories
- Responsive mobile layout

### Sprint 5 — Deployment

- Docker Compose
- GitHub Actions CI/CD
- PostgreSQL option
- Production configuration

### Post-MVP

- CSV export
- Budget targets and alerts
- AI-powered categorization
- Receipt upload / OCR
- Email renewal reminders

---

## Phase Breakdown (Scaffold Generation)

| Phase | Deliverable | Status |
|-------|-------------|--------|
| Phase 1 | Folder structure, empty packages, README, .gitignore, requirements.txt, docs | Complete |
| Phase 2 | Backend foundation (config, database, main) | Complete |
| Phase 3 | Models and schemas (category, expense, budget) | Complete |
| Phase 4 | Repositories and services | Complete |
| Phase 5 | Routers and API endpoints | Complete |
| Phase 6 | Frontend (React + Vite, pages, API client) | Complete |
| Phase 7 | Seed data, dashboard/currency APIs, polish, documentation | Complete |

---

## Phase 7 Additions

- Default category seed data on first startup
- `GET /api/dashboard` — monthly totals and budget progress
- `GET /api/currency/rates` — static exchange rates
- Frontend currency selector with converted amounts
- Dashboard budget progress table
- Updated README and dependency log

---

## Teaching Notes

Sprint 0 code is **intentionally simple** and **designed to be refactored**. Later sprints will:

- Add a User model and scope all data to authenticated users (Sprint 2)
- Extract patterns students already wrote into reusable abstractions (Sprint 3)
- Replace `useState`/`useEffect` data fetching with React Query (Sprint 4)

Every layer exists so students can see **where** each concern belongs before learning **why** it belongs there.
