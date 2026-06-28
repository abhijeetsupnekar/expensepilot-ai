"""Pydantic schemas for category data."""

from pydantic import BaseModel, ConfigDict, Field


class CategoryBase(BaseModel):
    """Shared fields for category create and update."""

    name: str = Field(..., min_length=1, max_length=100)
    description: str | None = None


class CategoryCreate(CategoryBase):
    """Payload for creating a category."""


class CategoryUpdate(BaseModel):
    """Payload for updating a category."""

    name: str | None = Field(default=None, min_length=1, max_length=100)
    description: str | None = None


class CategoryRead(CategoryBase):
    """Category data returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
