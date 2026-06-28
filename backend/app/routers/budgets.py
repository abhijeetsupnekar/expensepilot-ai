"""Budget HTTP endpoints."""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.routers.errors import raise_for_service_error
from app.schemas.budget import BudgetCreate, BudgetRead, BudgetUpdate
from app.services import budget_service

router = APIRouter(prefix="/api/budgets", tags=["budgets"])


@router.get("", response_model=list[BudgetRead])
def list_budgets(db: Session = Depends(get_db)):
    """Return all budgets."""
    return budget_service.list_budgets(db)


@router.get("/{budget_id}", response_model=BudgetRead)
def get_budget(budget_id: int, db: Session = Depends(get_db)):
    """Return a single budget by id."""
    try:
        return budget_service.get_budget(db, budget_id)
    except ValueError as error:
        raise_for_service_error(error)


@router.post("", response_model=BudgetRead, status_code=status.HTTP_201_CREATED)
def create_budget(data: BudgetCreate, db: Session = Depends(get_db)):
    """Create a new budget."""
    try:
        return budget_service.create_budget(db, data)
    except ValueError as error:
        raise_for_service_error(error)


@router.put("/{budget_id}", response_model=BudgetRead)
def update_budget(
    budget_id: int,
    data: BudgetUpdate,
    db: Session = Depends(get_db),
):
    """Update an existing budget."""
    try:
        return budget_service.update_budget(db, budget_id, data)
    except ValueError as error:
        raise_for_service_error(error)


@router.delete("/{budget_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_budget(budget_id: int, db: Session = Depends(get_db)):
    """Delete a budget."""
    try:
        budget_service.delete_budget(db, budget_id)
    except ValueError as error:
        raise_for_service_error(error)
