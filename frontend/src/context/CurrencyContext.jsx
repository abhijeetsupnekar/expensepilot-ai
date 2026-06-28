import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client.js";

const CurrencyContext = createContext(null);

const STORAGE_KEY = "displayCurrency";

export function CurrencyProvider({ children }) {
  const [displayCurrency, setDisplayCurrency] = useState(
    () => localStorage.getItem(STORAGE_KEY) || "USD"
  );
  const [rates, setRates] = useState({ USD: 1 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRates() {
      try {
        const data = await api.getCurrencyRates();
        setRates(data.rates);
      } finally {
        setLoading(false);
      }
    }

    loadRates();
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, displayCurrency);
  }, [displayCurrency]);

  function convert(amount, fromCurrency) {
    if (!rates[fromCurrency] || !rates[displayCurrency]) {
      return amount;
    }
    if (fromCurrency === displayCurrency) {
      return amount;
    }
    return amount * (rates[displayCurrency] / rates[fromCurrency]);
  }

  const value = {
    displayCurrency,
    setDisplayCurrency,
    rates,
    loading,
    convert,
  };

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
