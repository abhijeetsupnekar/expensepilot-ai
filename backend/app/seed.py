"""Seed default data on first startup."""

from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models.category import Category
from app.repositories import category_repository

DEFAULT_CATEGORIES = [
    {"name": "Food", "description": "Groceries and dining"},
    {"name": "Transport", "description": "Travel and commuting"},
    {"name": "Utilities", "description": "Bills and household services"},
    {"name": "Entertainment", "description": "Leisure and subscriptions"},
    {"name": "Health", "description": "Medical and wellness"},
    {"name": "Shopping", "description": "Retail and personal items"},
    {"name": "Other", "description": "Miscellaneous spending"},
]


def seed_default_categories(db: Session) -> None:
    """Insert default categories when the database is empty."""
    if category_repository.get_all(db):
        return

    for item in DEFAULT_CATEGORIES:
        category = Category(name=item["name"], description=item["description"])
        category_repository.create(db, category)


def seed_data() -> None:
    """Run all seed routines."""
    db = SessionLocal()
    try:
        seed_default_categories(db)
    finally:
        db.close()
