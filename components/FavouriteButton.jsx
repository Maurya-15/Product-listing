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
      className={`rounded-md px-2 text-2xl leading-8 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-blue-600 ${
        isFavourite ? "text-amber-600" : "text-neutral-500"
      }`}
    >
      {isFavourite ? "★" : "☆"}
    </button>
  );
}
