"""Pydantic schemas for currency data."""

from pydantic import BaseModel


class CurrencyRatesRead(BaseModel):
    """Static exchange rates keyed by currency code."""

    rates: dict[str, float]
