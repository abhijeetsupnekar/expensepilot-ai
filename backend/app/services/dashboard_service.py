"""Dashboard aggregation logic."""

from datetime import date

from sqlalchemy.orm import Session

from app.repositories import budget_repository, category_repository, expense_repository
from app.services.currency_service import convert
from app.services.currency_service import SUPPORTED_CURRENCIES


def _is_current_month(expense_date: date) -> bool:
    today = date.today()
    return (
        expense_date.year == today.year
        and expense_date.month == today.month
    )


def get_dashboard(db: Session, display_currency: str = "USD") -> dict:
    """Build dashboard summary data for the current month."""
    if display_currency not in SUPPORTED_CURRENCIES:
        raise ValueError(f"Unsupported display currency: {display_currency}")

    categories = category_repository.get_all(db)
    expenses = expense_repository.get_all(db)
    budgets = budget_repository.get_all(db)

    budget_by_category = {budget.category_id: budget for budget in budgets}
    monthly_expenses = [
        expense for expense in expenses if _is_current_month(expense.expense_date)
    ]

    monthly_total = sum(
        convert(expense.amount, expense.currency, display_currency)
        for expense in monthly_expenses
    )

    category_summaries = []
    for category in categories:
        spent = sum(
            convert(expense.amount, expense.currency, display_currency)
            for expense in monthly_expenses
            if expense.category_id == category.id
        )
        budget = budget_by_category.get(category.id)
        budget_amount = None
        if budget is not None:
            budget_amount = convert(budget.amount, budget.currency, display_currency)

        category_summaries.append(
            {
                "category_id": category.id,
                "category_name": category.name,
                "spent": spent,
                "budget": budget_amount,
            }
        )

    recent_expenses = expenses[:5]

    return {
        "display_currency": display_currency,
        "monthly_total": round(monthly_total, 2),
        "expense_count": len(monthly_expenses),
        "category_count": len(categories),
        "budget_count": len(budgets),
        "category_summaries": category_summaries,
        "recent_expenses": recent_expenses,
    }
