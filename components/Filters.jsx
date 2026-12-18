"use client";

import { useFilterStore } from "@/store/useFilterStore";

export default function Filters({ categories }) {
  const search = useFilterStore((s) => s.search);
  const category = useFilterStore((s) => s.category);
  const sort = useFilterStore((s) => s.sort);
  const setSearch = useFilterStore((s) => s.setSearch);
  const setCategory = useFilterStore((s) => s.setCategory);
  const setSort = useFilterStore((s) => s.setSort);

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="sm:flex-1">
        <label htmlFor="search" className="field-label">Search</label>
        <input
          id="search"
          type="search"
          placeholder="Name or category"
          className="field"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <div className="sm:w-48">
        <label htmlFor="category-filter" className="field-label">Filter by category</label>
        <select
          id="category-filter"
          className="field"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="All">All</option>
          {categories.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="sm:w-48">
        <label htmlFor="sort" className="field-label">Sort by</label>
        <select
          id="sort"
          className="field"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="newest">Newest</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </div>
    </div>
  );
}
