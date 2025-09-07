export class Paginator {
  constructor({ pageSize = 12, provider }) {
    this.page = 1;
    this.pageSize = pageSize;
    this.provider = provider;
    this.total = 0;
  }
  async fetch() {
    const { items, total, page, pageSize } = await this.provider({
      page: this.page,
      pageSize: this.pageSize,
    });
    this.total = total;
    this.page = page;
    this.pageSize = pageSize;
    return items;
  }
  hasNext() {
    return this.page * this.pageSize < this.total;
  }
  hasPrev() {
    return this.page > 1;
  }
  next() {
    if (this.hasNext()) this.page++;
    return this.fetch();
  }
  prev() {
    if (this.hasPrev()) this.page--;
    return this.fetch();
  }
}
