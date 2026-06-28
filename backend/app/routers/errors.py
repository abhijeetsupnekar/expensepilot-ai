"""Map service-layer errors to HTTP responses."""

from fastapi import HTTPException


def raise_for_service_error(error: ValueError) -> None:
    """Convert a service ValueError into an HTTPException."""
    message = str(error)
    lower = message.lower()

    if "not found" in lower:
        status_code = 404
    elif (
        "already exists" in lower
        or "already has" in lower
        or "cannot be deleted" in lower
    ):
        status_code = 409
    else:
        status_code = 400

    raise HTTPException(status_code=status_code, detail=message) from error
