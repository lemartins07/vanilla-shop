const byCategory = (cat) => ({
  id: 'byCategory',
  apply: (arr) => (cat ? arr.filter((p) => p.category === cat) : arr),
});
const byQuery = (q) => ({
  id: 'byQuery',
  apply: (arr) =>
    q
      ? arr.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()))
      : arr,
});
const byPriceRange = (min = null, max = null) => ({
  id: 'byPriceRange',
  apply: (arr) =>
    arr.filter(
      (p) => (min == null || p.price >= min) && (max == null || p.price <= max)
    ),
});
const byInStock = (only = true) => ({
  id: 'byInStock',
  apply: (arr) => (only ? arr.filter((p) => (p.stock ?? 0) > 0) : arr),
});

export function composeFilters(...strategies) {
  return {
    id: 'composedFilter',
    apply: (arr) => strategies.reduce((acc, s) => s.apply(acc), arr),
  };
}

export const FilterFactory = {
  make({
    q,
    category,
    minPrice = null,
    maxPrice = null,
    onlyInStock = false,
  } = {}) {
    return composeFilters(
      byQuery(q),
      byCategory(category),
      byPriceRange(minPrice, maxPrice),
      byInStock(onlyInStock)
    );
  },
};
