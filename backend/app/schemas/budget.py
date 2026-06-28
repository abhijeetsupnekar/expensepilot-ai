"""Pydantic schemas for budget data."""

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

CurrencyCode = Literal["USD", "EUR", "GBP", "INR"]


class BudgetBase(BaseModel):
    """Shared fields for budget create and update."""

    category_id: int = Field(..., gt=0)
    amount: float = Field(..., gt=0)
    currency: CurrencyCode


class BudgetCreate(BudgetBase):
    """Payload for creating a budget."""


class BudgetUpdate(BaseModel):
    """Payload for updating a budget."""

    category_id: int | None = Field(default=None, gt=0)
    amount: float | None = Field(default=None, gt=0)
    currency: CurrencyCode | None = None


class BudgetRead(BudgetBase):
    """Budget data returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
