import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFavouritesStore = create(
  persist(
    (set, get) => ({
      favouriteIds: [],
      isFavourite: (id) => get().favouriteIds.includes(id),
      toggleFavourite: (id) =>
        set((state) => ({
          favouriteIds: state.favouriteIds.includes(id)
            ? state.favouriteIds.filter((favouriteId) => favouriteId !== id)
            : [...state.favouriteIds, id],
        })),
      removeFavourite: (id) =>
        set((state) => ({
          favouriteIds: state.favouriteIds.filter((favouriteId) => favouriteId !== id),
        })),
      clearFavourites: () => set({ favouriteIds: [] }),
    }),
    {
      name: "favourites", // localStorage key
      // The server has no localStorage, so it always renders with no favourites.
      // Skipping the automatic load keeps the first browser render identical (no
      // hydration mismatch); ProductsPage calls rehydrate() after it mounts.
      skipHydration: true,
    }
  )
);
