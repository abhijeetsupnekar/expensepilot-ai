import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import BudgetForm, { emptyBudgetForm } from "../components/BudgetForm.jsx";
import BudgetList from "../components/BudgetList.jsx";

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyBudgetForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadData() {
    try {
      setLoading(true);
      setError(null);
      const [budgetData, categoryData] = await Promise.all([
        api.getBudgets(),
        api.getCategories(),
      ]);
      setBudgets(budgetData);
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
    setForm(emptyBudgetForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setError(null);
      const payload = {
        category_id: Number(form.category_id),
        amount: Number(form.amount),
        currency: form.currency,
      };

      if (editingId) {
        await api.updateBudget(editingId, payload);
      } else {
        await api.createBudget(payload);
      }

      resetForm();
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(budget) {
    setEditingId(budget.id);
    setForm({
      category_id: String(budget.category_id),
      amount: String(budget.amount),
      currency: budget.currency,
    });
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this budget?")) {
      return;
    }

    try {
      setError(null);
      await api.deleteBudget(id);
      if (editingId === id) {
        resetForm();
      }
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <p className="status">Loading budgets...</p>;
  }

  return (
    <div className="page">
      <h2 className="page-title">Budgets</h2>
      {categories.length === 0 && (
        <p className="notice">
          Create a category first before setting a budget.
        </p>
      )}
      <BudgetForm
        form={form}
        categories={categories}
        editingId={editingId}
        error={error}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />
      <BudgetList
        budgets={budgets}
        categories={categories}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
