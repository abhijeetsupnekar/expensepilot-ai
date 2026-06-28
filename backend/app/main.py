"""FastAPI application entry point."""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import init_db
from app.routers import (
    budgets_router,
    categories_router,
    currency_router,
    dashboard_router,
    expenses_router,
)
from app.seed import seed_data


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Run startup and shutdown tasks for the application."""
    init_db()
    seed_data()
    yield


app = FastAPI(
    title="ExpensePilot AI",
    description="Track Smart. Spend Smarter.",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(categories_router)
app.include_router(expenses_router)
app.include_router(budgets_router)
app.include_router(dashboard_router)
app.include_router(currency_router)


@app.get("/health")
def health_check():
    """Confirm the API is running."""
    return {"status": "ok"}
