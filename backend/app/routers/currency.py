"""Currency HTTP endpoints."""

from fastapi import APIRouter

from app.schemas.currency import CurrencyRatesRead
from app.services import currency_service

router = APIRouter(prefix="/api/currency", tags=["currency"])


@router.get("/rates", response_model=CurrencyRatesRead)
def get_currency_rates():
    """Return the static exchange rate table."""
    return {"rates": currency_service.get_rates()}
