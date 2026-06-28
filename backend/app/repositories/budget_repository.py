"""Data access operations for budgets."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.budget import Budget


def get_all(db: Session) -> list[Budget]:
    """Return all budgets ordered by category id."""
    statement = select(Budget).order_by(Budget.category_id)
    return list(db.scalars(statement).all())


def get_by_id(db: Session, budget_id: int) -> Budget | None:
    """Return a budget by primary key."""
    return db.get(Budget, budget_id)


def get_by_category_id(db: Session, category_id: int) -> Budget | None:
    """Return the budget assigned to a category, if one exists."""
    statement = select(Budget).where(Budget.category_id == category_id)
    return db.scalars(statement).first()


def create(db: Session, budget: Budget) -> Budget:
    """Persist a new budget."""
    db.add(budget)
    db.commit()
    db.refresh(budget)
    return budget


def update(db: Session, budget: Budget) -> Budget:
    """Persist changes to an existing budget."""
    db.commit()
    db.refresh(budget)
    return budget


def delete(db: Session, budget: Budget) -> None:
    """Remove a budget from the database."""
    db.delete(budget)
    db.commit()
