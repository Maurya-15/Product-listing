"use client";

import { useState } from "react";
import FavouriteButton from "@/components/FavouriteButton";
const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

function CategoryBadge({ category }) {
  return (
    <span className="inline-block rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700">
      {category}
    </span>
  );
}

export default function ProductList({ products, onDeleted }) {
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  async function handleDelete(product) {
    if (!confirm(`Delete “${product.name}”?`)) return;

    setDeletingId(product.id);
    setDeleteError("");
    try {
      const response = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Request failed");
      onDeleted(product.id);
    } catch {
      setDeleteError(`Could not delete “${product.name}”. Please try again.`);
    } finally {
      setDeletingId(null);
    }
  }

  // Used by both layouts below, so the actions are written only once.
  function renderActions(product) {
    return (
      <div className="flex shrink-0 items-center justify-end gap-2">
        <FavouriteButton product={product} />
        <button
          type="button"
          onClick={() => handleDelete(product)}
          disabled={deletingId !== null}
          aria-label={`Delete ${product.name}`}
          className="button-secondary"
        >
          {deletingId === product.id ? "Deleting…" : "Delete"}
        </button>
      </div>
    );
  }

  return (
    <>
      {deleteError && (
        <p role="alert" className="border-b border-neutral-200 px-4 py-3 text-sm text-red-700">
          {deleteError}
        </p>
      )}
      {/* Laptop and tablet: table */}
      <table className="hidden w-full text-left text-sm md:table">
        <thead className="border-b border-neutral-200 text-neutral-600">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">Name</th>
            <th scope="col" className="px-4 py-3 font-medium">Category</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Price</th>
            <th scope="col" className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {products.map((product) => (
            <tr key={product.id}>
              <td className="px-4 py-3 font-medium break-words">{product.name}</td>
              <td className="px-4 py-3">
                <CategoryBadge category={product.category} />
              </td>
              <td className="px-4 py-3 text-right tabular-nums">
                {priceFormatter.format(product.price)}
              </td>
              <td className="px-4 py-3">{renderActions(product)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile: cards */}
      <ul className="divide-y divide-neutral-100 md:hidden">
        {products.map((product) => (
          <li key={product.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <p className="min-w-0 font-medium break-words">{product.name}</p>
              <p className="shrink-0 tabular-nums">{priceFormatter.format(product.price)}</p>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <CategoryBadge category={product.category} />
              {renderActions(product)}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
