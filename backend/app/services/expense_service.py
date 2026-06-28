"""Business logic for expenses."""

from sqlalchemy.orm import Session

from app.models.expense import Expense
from app.repositories import expense_repository
from app.schemas.expense import ExpenseCreate, ExpenseUpdate
from app.services.category_service import get_category


def list_expenses(db: Session) -> list[Expense]:
    """Return all expenses."""
    return expense_repository.get_all(db)


def get_expense(db: Session, expense_id: int) -> Expense:
    """Return an expense or raise if it does not exist."""
    expense = expense_repository.get_by_id(db, expense_id)
    if expense is None:
        raise ValueError(f"Expense with id {expense_id} not found.")
    return expense


def create_expense(db: Session, data: ExpenseCreate) -> Expense:
    """Create an expense after validating the category exists."""
    get_category(db, data.category_id)

    expense = Expense(
        amount=data.amount,
        currency=data.currency,
        expense_date=data.expense_date,
        category_id=data.category_id,
        description=data.description,
    )
    return expense_repository.create(db, expense)


def update_expense(
    db: Session,
    expense_id: int,
    data: ExpenseUpdate,
) -> Expense:
    """Update an expense after validating it and its category exist."""
    expense = get_expense(db, expense_id)

    if data.category_id is not None:
        get_category(db, data.category_id)
        expense.category_id = data.category_id

    if data.amount is not None:
        expense.amount = data.amount

    if data.currency is not None:
        expense.currency = data.currency

    if data.expense_date is not None:
        expense.expense_date = data.expense_date

    if data.description is not None:
        expense.description = data.description

    return expense_repository.update(db, expense)


def delete_expense(db: Session, expense_id: int) -> None:
    """Delete an expense."""
    expense = get_expense(db, expense_id)
    expense_repository.delete(db, expense)
