import { create } from "zustand";

const defaultFilters = { search: "", category: "All", sort: "newest" };

// Holds only what the user picked. The filtered list is derived from it in ProductsPage.
// Read with selectors, e.g. useFilterStore((s) => s.search), so a component
// re-renders only when the value it uses changes.
export const useFilterStore = create((set) => ({
  ...defaultFilters,
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  setSort: (sort) => set({ sort }), // "newest" | "price-asc" | "price-desc"
  resetFilters: () => set(defaultFilters),
}));
