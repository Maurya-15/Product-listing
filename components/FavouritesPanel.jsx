"use client";

import { useFavouritesStore } from "@/store/useFavouritesStore";

export default function FavouritesPanel({ products }) {
  const favouriteIds = useFavouritesStore((s) => s.favouriteIds);
  const removeFavourite = useFavouritesStore((s) => s.removeFavourite);
  const clearFavourites = useFavouritesStore((s) => s.clearFavourites);

  // The store keeps only ids; names come from the product list, so they can't go stale.
  const favourites = products.filter((product) => favouriteIds.includes(product.id));

  return (
    <section aria-labelledby="favourites-heading">
      <div className="flex min-h-9 items-center justify-between gap-3 border-b-2 border-ink pb-1">
        <h2 id="favourites-heading" className="text-2xl leading-none font-semibold font-stretch-75%">
          Favourites ({favourites.length})
        </h2>
        {favourites.length > 0 && (
          <button type="button" onClick={clearFavourites} className="button-text">
            Clear all
          </button>
        )}
      </div>

      {favourites.length === 0 ? (
        <p className="mt-3 text-sm text-muted">Press the star on a product to keep it here.</p>
      ) : (
        <ul className="divide-y divide-line">
          {favourites.map((product) => (
            <li key={product.id} className="flex items-center justify-between gap-2 py-1.5">
              <span className="min-w-0 break-words">{product.name}</span>
              <button
                type="button"
                onClick={() => removeFavourite(product.id)}
                aria-label={`Remove ${product.name} from favourites`}
                className="button-text shrink-0"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
