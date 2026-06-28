import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client.js";
import { useCurrency } from "../context/CurrencyContext.jsx";
import { formatCurrency } from "../utils/formatCurrency.js";
import { formatDate } from "../utils/formatDate.js";

export default function Dashboard() {
  const { displayCurrency } = useCurrency();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        setError(null);
        setDashboard(await api.getDashboard(displayCurrency));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [displayCurrency]);

  if (loading) {
    return <p className="status">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  const currency = dashboard.display_currency;

  return (
    <div className="page">
      <h2 className="page-title">Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">This Month&apos;s Spending</span>
          <span className="stat-value">
            {formatCurrency(dashboard.monthly_total, currency)}
          </span>
          <span className="stat-meta">{dashboard.expense_count} expenses</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Categories</span>
          <span className="stat-value">{dashboard.category_count}</span>
          <Link to="/categories" className="stat-link">
            Manage categories
          </Link>
        </div>
        <div className="stat-card">
          <span className="stat-label">Budgets</span>
          <span className="stat-value">{dashboard.budget_count}</span>
          <Link to="/budgets" className="stat-link">
            Manage budgets
          </Link>
        </div>
      </div>

      <section className="card">
        <h3>Budget Progress (This Month)</h3>
        {dashboard.category_summaries.length === 0 ? (
          <p className="empty">No categories available.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Spent</th>
                <th>Budget</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.category_summaries.map((row) => {
                const overBudget =
                  row.budget !== null && row.spent > row.budget;
                return (
                  <tr key={row.category_id}>
                    <td>{row.category_name}</td>
                    <td>{formatCurrency(row.spent, currency)}</td>
                    <td>
                      {row.budget !== null
                        ? formatCurrency(row.budget, currency)
                        : "—"}
                    </td>
                    <td>
                      {row.budget === null ? (
                        <span className="badge">No budget</span>
                      ) : overBudget ? (
                        <span className="badge badge-warning">Over budget</span>
                      ) : (
                        <span className="badge badge-ok">On track</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>

      <section className="card">
        <h3>Recent Expenses</h3>
        {dashboard.recent_expenses.length === 0 ? (
          <p className="empty">
            No expenses recorded yet.{" "}
            <Link to="/expenses">Add your first expense</Link>.
          </p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.recent_expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{formatDate(expense.expense_date)}</td>
                  <td>{expense.description || "—"}</td>
                  <td>{formatCurrency(expense.amount, expense.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
