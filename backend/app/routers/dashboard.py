"""Dashboard HTTP endpoints."""

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.routers.errors import raise_for_service_error
from app.schemas.dashboard import DashboardRead
from app.services import dashboard_service

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("", response_model=DashboardRead)
def get_dashboard(
    display_currency: str = Query(default="USD"),
    db: Session = Depends(get_db),
):
    """Return monthly spending summary and budget progress."""
    try:
        return dashboard_service.get_dashboard(db, display_currency)
    except ValueError as error:
        raise_for_service_error(error)
