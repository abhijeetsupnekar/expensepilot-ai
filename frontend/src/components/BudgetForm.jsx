import { CURRENCIES } from "./ExpenseForm.jsx";

const emptyForm = {
  category_id: "",
  amount: "",
  currency: "USD",
};

export default function BudgetForm({
  form,
  categories,
  editingId,
  error,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <section className="card">
      <h2>{editingId ? "Edit Budget" : "Add Budget"}</h2>
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={onSubmit}>
        <label>
          Category
          <select
            name="category_id"
            value={form.category_id}
            onChange={onChange}
            required
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Amount
          <input
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={onChange}
            required
          />
        </label>
        <label>
          Currency
          <select name="currency" value={form.currency} onChange={onChange}>
            {CURRENCIES.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
        </label>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? "Update" : "Create"}
          </button>
          {editingId && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export { emptyForm as emptyBudgetForm };
