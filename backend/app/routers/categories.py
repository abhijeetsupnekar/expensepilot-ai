"""Category HTTP endpoints."""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.routers.errors import raise_for_service_error
from app.schemas.category import CategoryCreate, CategoryRead, CategoryUpdate
from app.services import category_service

router = APIRouter(prefix="/api/categories", tags=["categories"])


@router.get("", response_model=list[CategoryRead])
def list_categories(db: Session = Depends(get_db)):
    """Return all categories."""
    return category_service.list_categories(db)


@router.get("/{category_id}", response_model=CategoryRead)
def get_category(category_id: int, db: Session = Depends(get_db)):
    """Return a single category by id."""
    try:
        return category_service.get_category(db, category_id)
    except ValueError as error:
        raise_for_service_error(error)


@router.post("", response_model=CategoryRead, status_code=status.HTTP_201_CREATED)
def create_category(data: CategoryCreate, db: Session = Depends(get_db)):
    """Create a new category."""
    try:
        return category_service.create_category(db, data)
    except ValueError as error:
        raise_for_service_error(error)


@router.put("/{category_id}", response_model=CategoryRead)
def update_category(
    category_id: int,
    data: CategoryUpdate,
    db: Session = Depends(get_db),
):
    """Update an existing category."""
    try:
        return category_service.update_category(db, category_id, data)
    except ValueError as error:
        raise_for_service_error(error)


@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_category(category_id: int, db: Session = Depends(get_db)):
    """Delete a category."""
    try:
        category_service.delete_category(db, category_id)
    except ValueError as error:
        raise_for_service_error(error)
