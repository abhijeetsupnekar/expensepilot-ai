"""Static currency conversion rates and helpers."""

SUPPORTED_CURRENCIES = ("USD", "EUR", "GBP", "INR")

# Rates express how many units of each currency equal 1 USD.
RATES: dict[str, float] = {
    "USD": 1.0,
    "EUR": 0.92,
    "GBP": 0.79,
    "INR": 83.12,
}


def get_rates() -> dict[str, float]:
    """Return the static exchange rate table."""
    return RATES.copy()


def convert(amount: float, from_currency: str, to_currency: str) -> float:
    """Convert an amount from one currency to another."""
    if from_currency not in RATES:
        raise ValueError(f"Unsupported currency: {from_currency}")
    if to_currency not in RATES:
        raise ValueError(f"Unsupported currency: {to_currency}")

    numeric_amount = float(amount)

    if from_currency == to_currency:
        return round(numeric_amount, 2)

    converted = numeric_amount * (RATES[to_currency] / RATES[from_currency])
    return round(converted, 2)
