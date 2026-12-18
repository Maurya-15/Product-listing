"use client";

import { useFavouritesStore } from "@/store/useFavouritesStore";

export default function FavouriteButton({ product }) {
  // Selects a boolean, so only the button whose value changed re-renders.
  const isFavourite = useFavouritesStore((s) => s.isFavourite(product.id));
  const toggleFavourite = useFavouritesStore((s) => s.toggleFavourite);

  return (
    <button
      type="button"
      onClick={() => toggleFavourite(product.id)}
      aria-pressed={isFavourite}
      aria-label={`Favourite ${product.name}`}
      className="cursor-pointer rounded-sm p-2 focus-visible:outline-3 focus-visible:outline-(--focus)"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`size-6 stroke-ink stroke-[1.5] ${isFavourite ? "fill-tag" : "fill-transparent"}`}
      >
        <path
          strokeLinejoin="round"
          d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"
        />
      </svg>
    </button>
  );
}
