import { useCurrency } from "../context/CurrencyContext.jsx";

const CURRENCIES = ["USD", "EUR", "GBP", "INR"];

export default function CurrencySelector() {
  const { displayCurrency, setDisplayCurrency, loading } = useCurrency();

  return (
    <label className="currency-selector">
      <span>Display</span>
      <select
        value={displayCurrency}
        onChange={(event) => setDisplayCurrency(event.target.value)}
        disabled={loading}
      >
        {CURRENCIES.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
    </label>
  );
}
