const emptyForm = { name: "", description: "" };

export default function CategoryForm({
  form,
  editingId,
  error,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <section className="card">
      <h2>{editingId ? "Edit Category" : "Add Category"}</h2>
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={onSubmit}>
        <label>
          Name
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            required
            maxLength={100}
            placeholder="e.g. Food"
          />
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

export { emptyForm as emptyCategoryForm };
