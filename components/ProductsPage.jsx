"use client";

import { useEffect, useMemo, useState } from "react";
import FavouritesPanel from "@/components/FavouritesPanel";
import Filters from "@/components/Filters";
import ProductForm from "@/components/ProductForm";
import ProductList from "@/components/ProductList";
import { filterProducts } from "@/lib/filterProducts";
import { useFavouritesStore } from "@/store/useFavouritesStore";
import { useFilterStore } from "@/store/useFilterStore";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(1);

  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const sort = useFilterStore((s) => s.sort);
  const setCategory = useFilterStore((s) => s.setCategory);
  const resetFilters = useFilterStore((s) => s.resetFilters);

  const removeFavourite = useFavouritesStore((s) => s.removeFavourite);

  // Load saved favourites from localStorage after the first render (see the store).
  useEffect(() => {
    useFavouritesStore.persist.rehydrate();
  }, []);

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

  // Recalculated only when the products or a filter change.
  const visibleProducts = useMemo(
    () => filterProducts(products, { search, category, sort }),
    [products, search, category, sort]
  );

  // The API returns the saved product, so there is no need to fetch the list again.
  function handleAdded(product) {
    setProducts((current) => [product, ...current]);
  }

  function handleDeleted(id) {
    setProducts((current) => current.filter((product) => product.id !== id));
    removeFavourite(id);
    // If that was the last product in the selected category, its dropdown option is gone.
    const categoryStillUsed = products.some(
      (product) => product.id !== id && product.category === category
    );
    if (!categoryStillUsed) setCategory("All");
  }

  function handleRetry() {
    setLoading(true);
    setError("");
    setAttempt(attempt + 1);
  }

  return (
    <>
      <header className="bg-brand text-white [--focus:var(--color-tag)]">
        <div className="mx-auto max-w-5xl px-4 pt-8 pb-6 sm:px-6">
          <h1 className="mb-5 text-5xl leading-none font-bold font-stretch-75%">Products</h1>
          <Filters categories={categories} />
        </div>
      </header>

      {/* One column on mobile; on laptops the form sits in a side column. */}
      <main className="mx-auto grid max-w-5xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[17rem_1fr] lg:items-start lg:gap-12">
        <div className="space-y-8">
          <ProductForm categories={categories} onAdded={handleAdded} />
          {!loading && !error && <FavouritesPanel products={products} />}
        </div>

        <section aria-label="Product list" className="min-w-0">
          {loading && <p role="status" className="py-12 text-center text-muted">Loading products…</p>}

          {error && (
            <div role="alert" className="py-12 text-center">
              <p className="mb-4 text-red-800">{error}</p>
              <button type="button" onClick={handleRetry} className="button-primary">
                Retry
              </button>
            </div>
          )}

          {!loading && !error && (
            <>
              <p role="status" className="border-b-2 border-ink pb-2 text-sm text-muted">
                Showing {visibleProducts.length} of {products.length} products
              </p>
              {visibleProducts.length > 0 && (
                <ProductList products={visibleProducts} onDeleted={handleDeleted} />
              )}
              {visibleProducts.length === 0 && products.length > 0 && (
                <div className="py-12 text-center">
                  <p className="mb-4">No products match your filters</p>
                  <button type="button" onClick={resetFilters} className="button-primary">
                    Clear filters
                  </button>
                </div>
              )}
              {products.length === 0 && (
                <p className="py-12 text-center text-muted">No products yet. Add the first one with the form.</p>
              )}
            </>
          )}
        </section>
      </main>
    </>
  );
}
