"use client";

import { useEffect, useState } from "react";
import ProductForm from "@/components/ProductForm";
import ProductList from "@/components/ProductList";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(1);

  // Runs on mount, and again whenever Retry increases `attempt`.
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");
        // fetch only rejects on network failure, so a 500 has to be checked here.
        if (!response.ok) throw new Error("Request failed");
        setProducts(await response.json());
      } catch {
        setError("Could not load products. Please try again.");
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [attempt]);

  // Built from the data, so a new category shows up as soon as a product uses it.
  const categories = [...new Set(products.map((product) => product.category))].sort();

  // The API returns the saved product, so there is no need to fetch the list again.
  function handleAdded(product) {
    setProducts((current) => [product, ...current]);
  }

  function handleRetry() {
    setLoading(true);
    setError("");
    setAttempt(attempt + 1);
  }

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
        <p className="mt-1 text-sm text-neutral-600">Add products, then search, filter and sort the list.</p>
      </header>

      <ProductForm categories={categories} onAdded={handleAdded} />

      <section aria-label="Product list" className="rounded-lg border border-neutral-200 bg-white">
        {loading && <p role="status" className="p-8 text-center text-neutral-600">Loading products…</p>}

        {error && (
          <div role="alert" className="p-8 text-center">
            <p className="text-red-700">{error}</p>
            <button type="button" onClick={handleRetry} className="button-secondary mt-4">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && <ProductList products={products} />}
      </section>
    </main>
  );
}
