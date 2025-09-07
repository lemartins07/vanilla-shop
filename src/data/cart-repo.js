import { LocalStorageAdapter } from './adapters/local-storage-adapter.js';

export class CartRepository {
  constructor({ storage = new LocalStorageAdapter(), key = 'vs:cart' } = {}) {
    this.storage = storage;
    this.key = key;
  }
  getCart() {
    const c = this.storage.get(this.key);
    return c && Array.isArray(c.items) ? c : { items: [] };
  }
  saveCart(cart) {
    this.storage.set(this.key, cart);
  }
  clear() {
    this.storage.remove(this.key);
  }
}
