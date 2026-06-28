"""Data access operations for categories."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.category import Category


def get_all(db: Session) -> list[Category]:
    """Return all categories ordered by name."""
    statement = select(Category).order_by(Category.name)
    return list(db.scalars(statement).all())


def get_by_id(db: Session, category_id: int) -> Category | None:
    """Return a category by primary key."""
    return db.get(Category, category_id)


def get_by_name(db: Session, name: str) -> Category | None:
    """Return a category by unique name."""
    statement = select(Category).where(Category.name == name)
    return db.scalars(statement).first()


def create(db: Session, category: Category) -> Category:
    """Persist a new category."""
    db.add(category)
    db.commit()
    db.refresh(category)
    return category


def update(db: Session, category: Category) -> Category:
    """Persist changes to an existing category."""
    db.commit()
    db.refresh(category)
    return category


def delete(db: Session, category: Category) -> None:
    """Remove a category from the database."""
    db.delete(category)
    db.commit()
