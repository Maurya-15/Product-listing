"use client";

import { useFavouritesStore } from "@/store/useFavouritesStore";

export default function FavouritesPanel({ products }) {
  const favouriteIds = useFavouritesStore((s) => s.favouriteIds);
  const removeFavourite = useFavouritesStore((s) => s.removeFavourite);
  const clearFavourites = useFavouritesStore((s) => s.clearFavourites);

  // The store keeps only ids; names come from the product list, so they can't go stale.
  const favourites = products.filter((product) => favouriteIds.includes(product.id));

  return (
    <section
      aria-labelledby="favourites-heading"
      className="rounded-lg border border-neutral-200 bg-white p-4"
    >
      <div className="flex min-h-9 items-center justify-between gap-3">
        <h2 id="favourites-heading" className="font-semibold">
          Favourites ({favourites.length})
        </h2>
        {favourites.length > 0 && (
          <button type="button" onClick={clearFavourites} className="button-secondary">
            Clear all
          </button>
        )}
      </div>

      {favourites.length === 0 ? (
        <p className="mt-1 text-sm text-neutral-600">Press ☆ on a product to save it here.</p>
      ) : (
        <ul className="mt-3 flex flex-wrap gap-2">
          {favourites.map((product) => (
            <li
              key={product.id}
              className="flex max-w-full items-center gap-1 rounded-full bg-neutral-100 py-1 pr-1 pl-3 text-sm"
            >
              <span className="truncate">{product.name}</span>
              <button
                type="button"
                onClick={() => removeFavourite(product.id)}
                aria-label={`Remove ${product.name} from favourites`}
                className="size-6 shrink-0 rounded-full hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-blue-600"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
