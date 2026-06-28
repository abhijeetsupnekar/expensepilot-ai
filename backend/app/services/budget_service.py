"""Business logic for budgets."""

from sqlalchemy.orm import Session

from app.models.budget import Budget
from app.repositories import budget_repository
from app.schemas.budget import BudgetCreate, BudgetUpdate
from app.services.category_service import get_category


def list_budgets(db: Session) -> list[Budget]:
    """Return all budgets."""
    return budget_repository.get_all(db)


def get_budget(db: Session, budget_id: int) -> Budget:
    """Return a budget or raise if it does not exist."""
    budget = budget_repository.get_by_id(db, budget_id)
    if budget is None:
        raise ValueError(f"Budget with id {budget_id} not found.")
    return budget


def create_budget(db: Session, data: BudgetCreate) -> Budget:
    """Create a budget after validating the category exists and has no budget yet."""
    get_category(db, data.category_id)

    existing = budget_repository.get_by_category_id(db, data.category_id)
    if existing is not None:
        raise ValueError(
            f"Category with id {data.category_id} already has a budget."
        )

    budget = Budget(
        category_id=data.category_id,
        amount=data.amount,
        currency=data.currency,
    )
    return budget_repository.create(db, budget)


def update_budget(
    db: Session,
    budget_id: int,
    data: BudgetUpdate,
) -> Budget:
    """Update a budget after validating references and uniqueness rules."""
    budget = get_budget(db, budget_id)

    if data.category_id is not None and data.category_id != budget.category_id:
        get_category(db, data.category_id)

        existing = budget_repository.get_by_category_id(db, data.category_id)
        if existing is not None and existing.id != budget.id:
            raise ValueError(
                f"Category with id {data.category_id} already has a budget."
            )
        budget.category_id = data.category_id

    if data.amount is not None:
        budget.amount = data.amount

    if data.currency is not None:
        budget.currency = data.currency

    return budget_repository.update(db, budget)


def delete_budget(db: Session, budget_id: int) -> None:
    """Delete a budget."""
    budget = get_budget(db, budget_id)
    budget_repository.delete(db, budget)
