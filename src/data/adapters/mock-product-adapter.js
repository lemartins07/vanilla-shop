export class MockProductAdapter {
  constructor(http, basePath = '') {
    this.http = http;
    this.basePath = basePath;
  }
  async fetchAll() {
    const data = await this.http.get(`${this.basePath}/products.json`);
    return Array.isArray(data) ? data : data.products || [];
  }
  async fetchById(id) {
    const list = await this.fetchAll();
    return list.find((p) => String(p.id) === String(id)) || null;
  }
}
