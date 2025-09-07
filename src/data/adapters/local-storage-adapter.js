export class LocalStorageAdapter {
  constructor(storage = window.localStorage) {
    this.storage = storage;
  }
  get(key) {
    const raw = this.storage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  }
  set(key, value) {
    this.storage.setItem(key, JSON.stringify(value));
  }
  remove(key) {
    this.storage.removeItem(key);
  }
}
