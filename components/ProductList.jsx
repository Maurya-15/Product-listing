"use client";

import { useState } from "react";
import FavouriteButton from "@/components/FavouriteButton";

const priceFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

// Styled like the price label on the edge of a shop shelf.
function PriceTag({ price }) {
  return (
    <span className="inline-block min-w-28 rounded-xs bg-tag px-2.5 pt-1 pb-1.5 text-right text-xl leading-none font-bold tabular-nums font-stretch-75%">
      {priceFormatter.format(price)}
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
      <div className="flex shrink-0 items-center justify-end gap-1">
        <FavouriteButton product={product} />
        <button
          type="button"
          onClick={() => handleDelete(product)}
          disabled={deletingId !== null}
          aria-label={`Delete ${product.name}`}
          className="button-text"
        >
          {deletingId === product.id ? "Deleting…" : "Delete"}
        </button>
      </div>
    );
  }

  return (
    <>
      {deleteError && (
        <p role="alert" className="border-b border-line py-3 text-sm text-red-800">
          {deleteError}
        </p>
      )}
      {/* Laptop and tablet: table */}
      <table className="hidden w-full text-left md:table">
        <thead className="border-b border-line text-sm text-muted">
          <tr>
            <th scope="col" className="py-2 pr-4 font-medium">Name</th>
            <th scope="col" className="py-2 pr-4 font-medium">Category</th>
            <th scope="col" className="py-2 pr-4 text-right font-medium">Price</th>
            <th scope="col" className="py-2 pr-2 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-white">
              <td className="py-3 pr-4 text-lg leading-tight font-medium break-words">{product.name}</td>
              <td className="py-3 pr-4 text-muted">{product.category}</td>
              <td className="py-3 pr-4 text-right">
                <PriceTag price={product.price} />
              </td>
              <td className="py-3">{renderActions(product)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile: cards */}
      <ul className="divide-y divide-line md:hidden">
        {products.map((product) => (
          <li key={product.id} className="py-4">
            <div className="flex items-start justify-between gap-3">
              <p className="min-w-0 text-lg leading-tight font-medium break-words">{product.name}</p>
              <p className="shrink-0">
                <PriceTag price={product.price} />
              </p>
            </div>
            <div className="mt-1 flex items-center justify-between gap-3">
              <p className="min-w-0 break-words text-muted">{product.category}</p>
              {renderActions(product)}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
