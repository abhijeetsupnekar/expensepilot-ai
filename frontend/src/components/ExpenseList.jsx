import { formatCurrency } from "../utils/formatCurrency.js";
import { formatDate } from "../utils/formatDate.js";
import { useCurrency } from "../context/CurrencyContext.jsx";

export default function ExpenseList({
  expenses,
  categories,
  onEdit,
  onDelete,
}) {
  const { displayCurrency, convert } = useCurrency();
  const categoryMap = Object.fromEntries(
    categories.map((category) => [category.id, category.name])
  );

  if (expenses.length === 0) {
    return (
      <section className="card">
        <h2>Expenses</h2>
        <p className="empty">No expenses yet. Add your first expense above.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Expenses</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{formatDate(expense.expense_date)}</td>
              <td>{categoryMap[expense.category_id] || "Unknown"}</td>
              <td>{expense.description || "—"}</td>
              <td>
                {formatCurrency(
                  convert(expense.amount, expense.currency),
                  displayCurrency
                )}
                <span className="amount-original">
                  ({formatCurrency(expense.amount, expense.currency)})
                </span>
              </td>
              <td className="actions">
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() => onEdit(expense)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-small btn-danger"
                  onClick={() => onDelete(expense.id)}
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
