export const SortStrategies = {
  titleAsc: {
    id: 'titleAsc',
    apply: (arr) => [...arr].sort((a, b) => a.title.localeCompare(b.title)),
  },
  titleDesc: {
    id: 'titleDesc',
    apply: (arr) => [...arr].sort((a, b) => b.title.localeCompare(a.title)),
  },
  priceAsc: {
    id: 'priceAsc',
    apply: (arr) => [...arr].sort((a, b) => a.price - b.price),
  },
  priceDesc: {
    id: 'priceDesc',
    apply: (arr) => [...arr].sort((a, b) => b.price - a.price),
  },
};
export function getSortStrategy(id = 'titleAsc') {
  return SortStrategies[id] || SortStrategies.titleAsc;
}
