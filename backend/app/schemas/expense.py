"""Pydantic schemas for expense data."""

from datetime import date
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

CurrencyCode = Literal["USD", "EUR", "GBP", "INR"]


class ExpenseBase(BaseModel):
    """Shared fields for expense create and update."""

    amount: float = Field(..., gt=0)
    currency: CurrencyCode
    expense_date: date
    category_id: int = Field(..., gt=0)
    description: str | None = None


class ExpenseCreate(ExpenseBase):
    """Payload for creating an expense."""


class ExpenseUpdate(BaseModel):
    """Payload for updating an expense."""

    amount: float | None = Field(default=None, gt=0)
    currency: CurrencyCode | None = None
    expense_date: date | None = None
    category_id: int | None = Field(default=None, gt=0)
    description: str | None = None


class ExpenseRead(ExpenseBase):
    """Expense data returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
