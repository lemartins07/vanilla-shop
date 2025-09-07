import { FilterFactory } from './strategies/filter-strategies.js';
import { getSortStrategy } from './strategies/sort-strategies.js';
import { Paginator } from '../paginator.js';

export class CatalogController {
  constructor({ repo, view, defaultSort = 'titleAsc', pageSize = 12 }) {
    this.repo = repo;
    this.view = view;
    this.sortId = defaultSort;
    this.filters = {};
    this.pageSize = pageSize;
    this.paginator = new Paginator({ pageSize, provider: this.#provider });
  }

  #provider = async ({ page, pageSize }) => {
    // Busca bruta no repo (retorna lista já fatiada), depois aplica Strategies locais
    const { items, total } = await this.repo.list({ page, pageSize });
    const filter = FilterFactory.make(this.filters);
    const sort = getSortStrategy(this.sortId);
    const processed = sort.apply(filter.apply(items));
    return { items: processed, total, page, pageSize };
  };

  async init() {
    const items = await this.paginator.fetch();
    await this.view.render(items);
  }
  async applyFilters(filters) {
    this.filters = { ...this.filters, ...filters };
    return this.init();
  }
  async setSort(sortId) {
    this.sortId = sortId;
    return this.init();
  }
  async nextPage() {
    const items = await this.paginator.next();
    return this.view.render(items);
  }
  async prevPage() {
    const items = await this.paginator.prev();
    return this.view.render(items);
  }
}
