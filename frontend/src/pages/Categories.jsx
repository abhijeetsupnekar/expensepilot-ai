import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import CategoryForm, {
  emptyCategoryForm,
} from "../components/CategoryForm.jsx";
import CategoryList from "../components/CategoryList.jsx";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyCategoryForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadCategories() {
    try {
      setLoading(true);
      setError(null);
      setCategories(await api.getCategories());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setForm(emptyCategoryForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setError(null);
      const payload = {
        name: form.name.trim(),
        description: form.description.trim() || null,
      };

      if (editingId) {
        await api.updateCategory(editingId, payload);
      } else {
        await api.createCategory(payload);
      }

      resetForm();
      await loadCategories();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(category) {
    setEditingId(category.id);
    setForm({
      name: category.name,
      description: category.description || "",
    });
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this category?")) {
      return;
    }

    try {
      setError(null);
      await api.deleteCategory(id);
      if (editingId === id) {
        resetForm();
      }
      await loadCategories();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <p className="status">Loading categories...</p>;
  }

  return (
    <div className="page">
      <h2 className="page-title">Categories</h2>
      <CategoryForm
        form={form}
        editingId={editingId}
        error={error}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={resetForm}
      />
      <CategoryList
        categories={categories}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
