const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new Error(
      "Cannot reach the backend. Start it with: cd backend && uvicorn app.main:app --reload"
    );
  }

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detail = data.detail || "Something went wrong.";
    throw new Error(typeof detail === "string" ? detail : JSON.stringify(detail));
  }

  return data;
}

export const api = {
  getCategories: () => request("/api/categories"),
  createCategory: (body) =>
    request("/api/categories", { method: "POST", body: JSON.stringify(body) }),
  updateCategory: (id, body) =>
    request(`/api/categories/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  deleteCategory: (id) =>
    request(`/api/categories/${id}`, { method: "DELETE" }),

  getExpenses: () => request("/api/expenses"),
  createExpense: (body) =>
    request("/api/expenses", { method: "POST", body: JSON.stringify(body) }),
  updateExpense: (id, body) =>
    request(`/api/expenses/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  deleteExpense: (id) =>
    request(`/api/expenses/${id}`, { method: "DELETE" }),

  getBudgets: () => request("/api/budgets"),
  createBudget: (body) =>
    request("/api/budgets", { method: "POST", body: JSON.stringify(body) }),
  updateBudget: (id, body) =>
    request(`/api/budgets/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  deleteBudget: (id) =>
    request(`/api/budgets/${id}`, { method: "DELETE" }),

  getDashboard: (displayCurrency = "USD") =>
    request(`/api/dashboard?display_currency=${displayCurrency}`),

  getCurrencyRates: () => request("/api/currency/rates"),
};
