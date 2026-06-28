import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import ExpenseForm, { emptyExpenseForm } from "../components/ExpenseForm.jsx";
import ExpenseList from "../components/ExpenseList.jsx";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyExpenseForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadData() {
    try {
      setLoading(true);
      setError(null);
      const [expenseData, categoryData] = await Promise.all([
        api.getExpenses(),
        api.getCategories(),
      ]);
      setExpenses(expenseData);
      setCategories(categoryData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setForm(emptyExpenseForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setError(null);
      const payload = {
        amount: Number(form.amount),
        currency: form.currency,
        expense_date: form.expense_date,
        category_id: Number(form.category_id),
        description: form.description.trim() || null,
      };

      if (editingId) {
        await api.updateExpense(editingId, payload);
      } else {
        await api.createExpense(payload);
      }

      resetForm();
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(expense) {
    setEditingId(expense.id);
    setForm({
      amount: String(expense.amount),
      currency: expense.currency,
      expense_date: expense.expense_date,
      category_id: String(expense.category_id),
      description: expense.description || "",
    });
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this expense?")) {
      return;
    }

    try {
      setError(null);
      await api.deleteExpense(id);
      if (editingId === id) {
        resetForm();
      }
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <p className="status">Loading expenses...</p>;
  }

  return (
    <div className="page">
      <h2 className="page-title">Expenses</h2>
      {categories.length === 0 && (
        <p className="notice">
          Create a category first before adding expenses.
        </p>
      )}
      <ExpenseForm
        form={form}
        categories={categories}
        editingId={editingId}
        error={error}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />
      <ExpenseList
        expenses={expenses}
        categories={categories}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
