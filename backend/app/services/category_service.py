"""Business logic for categories."""

from sqlalchemy.orm import Session

from app.models.category import Category
from app.repositories import category_repository
from app.schemas.category import CategoryCreate, CategoryUpdate


def list_categories(db: Session) -> list[Category]:
    """Return all categories."""
    return category_repository.get_all(db)


def get_category(db: Session, category_id: int) -> Category:
    """Return a category or raise if it does not exist."""
    category = category_repository.get_by_id(db, category_id)
    if category is None:
        raise ValueError(f"Category with id {category_id} not found.")
    return category


def create_category(db: Session, data: CategoryCreate) -> Category:
    """Create a category after ensuring the name is unique."""
    existing = category_repository.get_by_name(db, data.name)
    if existing is not None:
        raise ValueError(f"Category with name '{data.name}' already exists.")

    category = Category(name=data.name, description=data.description)
    return category_repository.create(db, category)


def update_category(
    db: Session,
    category_id: int,
    data: CategoryUpdate,
) -> Category:
    """Update a category after validating it exists and the name is unique."""
    category = get_category(db, category_id)

    if data.name is not None and data.name != category.name:
        existing = category_repository.get_by_name(db, data.name)
        if existing is not None:
            raise ValueError(f"Category with name '{data.name}' already exists.")
        category.name = data.name

    if data.description is not None:
        category.description = data.description

    return category_repository.update(db, category)


def delete_category(db: Session, category_id: int) -> None:
    """Delete a category if it has no linked expenses."""
    category = get_category(db, category_id)

    if category.expenses:
        raise ValueError(
            f"Category with id {category_id} cannot be deleted because it has expenses."
        )

    category_repository.delete(db, category)
