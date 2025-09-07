import { ProductMapper } from './mappers/product-mapper.js';

export class ProductRepository {
  constructor(adapter) {
    this.adapter = adapter;
  }

  // MVP: filtra/ordena localmente; na Etapa 3 aplicaremos Strategy de sort/filter
  async list({ page = 1, pageSize = 20, filters = {}, sort = null } = {}) {
    const dtos = await this.adapter.fetchAll();
    let items = dtos.map(ProductMapper.toDomain);

    // filtros simples
    if (filters.category)
      items = items.filter((p) => p.category === filters.category);
    if (filters.q) {
      const q = filters.q.toLowerCase();
      items = items.filter((p) => p.title.toLowerCase().includes(q));
    }

    // ordenação simples
    if (sort) {
      const { by = 'title', dir = 'asc' } = sort;
      const s = dir === 'desc' ? -1 : 1;
      items.sort((a, b) => (a[by] > b[by] ? s : a[by] < b[by] ? -s : 0));
    }

    const total = items.length;
    const start = (page - 1) * pageSize;
    const paged = items.slice(start, start + pageSize);
    return { items: paged, total, page, pageSize };
  }

  async getById(id) {
    const dto = await this.adapter.fetchById(id);
    return dto ? ProductMapper.toDomain(dto) : null;
  }
}
