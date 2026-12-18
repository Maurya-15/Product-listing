// Pure function: returns a new array and never changes the one passed in.
export function filterProducts(products, { search, category, sort }) {
  const term = search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term);
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sort === "price-asc") return filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return filtered.sort((a, b) => b.price - a.price);
  return filtered; // "newest": the API already returns newest first
}
