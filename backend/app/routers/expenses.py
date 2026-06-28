"""Expense HTTP endpoints."""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.routers.errors import raise_for_service_error
from app.schemas.expense import ExpenseCreate, ExpenseRead, ExpenseUpdate
from app.services import expense_service

router = APIRouter(prefix="/api/expenses", tags=["expenses"])


@router.get("", response_model=list[ExpenseRead])
def list_expenses(db: Session = Depends(get_db)):
    """Return all expenses."""
    return expense_service.list_expenses(db)


@router.get("/{expense_id}", response_model=ExpenseRead)
def get_expense(expense_id: int, db: Session = Depends(get_db)):
    """Return a single expense by id."""
    try:
        return expense_service.get_expense(db, expense_id)
    except ValueError as error:
        raise_for_service_error(error)


@router.post("", response_model=ExpenseRead, status_code=status.HTTP_201_CREATED)
def create_expense(data: ExpenseCreate, db: Session = Depends(get_db)):
    """Create a new expense."""
    try:
        return expense_service.create_expense(db, data)
    except ValueError as error:
        raise_for_service_error(error)


@router.put("/{expense_id}", response_model=ExpenseRead)
def update_expense(
    expense_id: int,
    data: ExpenseUpdate,
    db: Session = Depends(get_db),
):
    """Update an existing expense."""
    try:
        return expense_service.update_expense(db, expense_id, data)
    except ValueError as error:
        raise_for_service_error(error)


@router.delete("/{expense_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_expense(expense_id: int, db: Session = Depends(get_db)):
    """Delete an expense."""
    try:
        expense_service.delete_expense(db, expense_id)
    except ValueError as error:
        raise_for_service_error(error)
