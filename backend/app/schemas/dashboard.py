"""Pydantic schemas for dashboard data."""

from pydantic import BaseModel, ConfigDict, Field

from app.schemas.expense import ExpenseRead


class CategoryBudgetSummary(BaseModel):
    """Spending versus budget for one category."""

    category_id: int
    category_name: str
    spent: float
    budget: float | None = None


class DashboardRead(BaseModel):
    """Dashboard summary returned by the API."""

    display_currency: str
    monthly_total: float
    expense_count: int
    category_count: int = Field(..., ge=0)
    budget_count: int = Field(..., ge=0)
    category_summaries: list[CategoryBudgetSummary]
    recent_expenses: list[ExpenseRead]

    model_config = ConfigDict(from_attributes=True)
