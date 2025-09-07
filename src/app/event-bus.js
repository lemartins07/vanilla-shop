export class EventBus {
  #topics = new Map();

  subscribe(topic, handler) {
    if (!this.#topics.has(topic)) {
      this.#topics.set(topic, new Set());
    }

    const set = this.#topics.get(topic);
    set.add(handler);

    // Retorna função de unsubscribe (prático p/ UI)
    return () => set.detele(handler);
  }

  once(topic, handler) {
    const off = this.subscribe(topic, (payload) => {
      off();
      handler(payload);
    });
    return off;
  }

  publish(topic, payload) {
    const set = this.#topics.get(topic);
    if (!set) return;

    // Copiamos o Set para evitar efeitos de remoção/adição durante iteração
    [...set].forEach((h) => {
      try {
        h(payload);
      } catch (e) {
        console.error('EventBus handler error:', e);
      }
    });
  }

  clear(topic) {
    topic ? this.#topics.delete(topic) : this.#topics.clear();
  }
}

// Convenção de tópicos iniciais (evita typos na app)
export const Topics = Object.freeze({
  CART_ADD: 'cart:add',
  CART_UPDATED: 'cart:updated',
  CATALOG_FILTER_CHANGED: 'catalog:filterChanged',
  AUTH_LOGIN: 'auth:login',
  AUTH_LOGOUT: 'auth:logout',
});
