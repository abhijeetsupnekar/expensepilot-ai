"""Data access operations for expenses."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.expense import Expense


def get_all(db: Session) -> list[Expense]:
    """Return all expenses ordered by date (newest first)."""
    statement = select(Expense).order_by(Expense.expense_date.desc())
    return list(db.scalars(statement).all())


def get_by_id(db: Session, expense_id: int) -> Expense | None:
    """Return an expense by primary key."""
    return db.get(Expense, expense_id)


def create(db: Session, expense: Expense) -> Expense:
    """Persist a new expense."""
    db.add(expense)
    db.commit()
    db.refresh(expense)
    return expense


def update(db: Session, expense: Expense) -> Expense:
    """Persist changes to an existing expense."""
    db.commit()
    db.refresh(expense)
    return expense


def delete(db: Session, expense: Expense) -> None:
    """Remove an expense from the database."""
    db.delete(expense)
    db.commit()
