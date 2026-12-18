"use client";

import { useState } from "react";
import { validateProduct } from "@/lib/validateProduct";

const emptyForm = { name: "", category: "", price: "" };

function Field({ id, label, error, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <input
        id={id}
        name={id}
        className="field"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-800">{error}</p>}
    </div>
  );
}

export default function ProductForm({ categories, onAdded }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({}); // one message per field
  const [formError, setFormError] = useState(""); // problems not tied to a field
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");
    setSuccess("");

    // Quick check for instant feedback. The API runs the same validation again,
    // because requests can reach it without going through this form.
    const { errors: clientErrors } = validateProduct(form);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSaving(true);
    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok) {
        setErrors(result.errors || {});
        if (!result.errors) setFormError(result.error);
        return;
      }

      onAdded(result);
      setForm(emptyForm);
      setSuccess(`Added “${result.name}”.`);
    } catch {
      setFormError("Could not reach the server. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    // noValidate turns off the browser's popups so our own messages are shown.
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-line bg-white p-5"
    >
      <h2 className="text-2xl leading-none font-semibold font-stretch-75%">Add a product</h2>

      {/* A disabled fieldset disables every input and button inside it. */}
      <fieldset disabled={saving} className="mt-4 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
        <Field
          id="name"
          label="Name"
          type="text"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Field
          id="category"
          label="Category"
          type="text"
          list="category-options"
          autoComplete="off"
          value={form.category}
          onChange={handleChange}
          error={errors.category}
        />
        <datalist id="category-options">
          {categories.map((category) => (
            <option key={category} value={category} />
          ))}
        </datalist>
        <Field
          id="price"
          label="Price (₹)"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={handleChange}
          error={errors.price}
        />
        <div className="sm:col-span-3 lg:col-span-1">
          <button type="submit" className="button-primary w-full sm:w-auto lg:w-full">
            {saving ? "Saving…" : "Add product"}
          </button>
        </div>
      </fieldset>

      {formError && <p role="alert" className="mt-3 text-sm text-red-800">{formError}</p>}
      {success && <p role="status" className="mt-3 text-sm font-medium text-brand">{success}</p>}
    </form>
  );
}
