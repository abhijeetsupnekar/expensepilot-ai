import { formatCurrency } from "../utils/formatCurrency.js";
import { useCurrency } from "../context/CurrencyContext.jsx";

export default function BudgetList({ budgets, categories, onEdit, onDelete }) {
  const { displayCurrency, convert } = useCurrency();
  const categoryMap = Object.fromEntries(
    categories.map((category) => [category.id, category.name])
  );

  if (budgets.length === 0) {
    return (
      <section className="card">
        <h2>Budgets</h2>
        <p className="empty">No budgets yet. Set a limit for a category above.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Budgets</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Limit</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {budgets.map((budget) => (
            <tr key={budget.id}>
              <td>{categoryMap[budget.category_id] || "Unknown"}</td>
              <td>
                {formatCurrency(
                  convert(budget.amount, budget.currency),
                  displayCurrency
                )}
              </td>
              <td className="actions">
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() => onEdit(budget)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-small btn-danger"
                  onClick={() => onDelete(budget.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
