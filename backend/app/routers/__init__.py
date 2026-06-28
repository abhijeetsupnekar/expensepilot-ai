"""HTTP route handlers."""

from app.routers.budgets import router as budgets_router
from app.routers.categories import router as categories_router
from app.routers.currency import router as currency_router
from app.routers.dashboard import router as dashboard_router
from app.routers.expenses import router as expenses_router

__all__ = [
    "budgets_router",
    "categories_router",
    "currency_router",
    "dashboard_router",
    "expenses_router",
]
