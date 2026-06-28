const CURRENCIES = ["USD", "EUR", "GBP", "INR"];

const emptyForm = {
  amount: "",
  currency: "USD",
  expense_date: new Date().toISOString().slice(0, 10),
  category_id: "",
  description: "",
};

export default function ExpenseForm({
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
      <h2>{editingId ? "Edit Expense" : "Add Expense"}</h2>
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={onSubmit}>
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
        <label>
          Date
          <input
            name="expense_date"
            type="date"
            value={form.expense_date}
            onChange={onChange}
            required
          />
        </label>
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
          Description
          <input
            name="description"
            value={form.description}
            onChange={onChange}
            placeholder="Optional description"
          />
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

export { emptyForm as emptyExpenseForm, CURRENCIES };
