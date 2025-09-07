import { BaseListView } from './base-list-view.js';
import { eventBus, Topics } from '../main.js';

export class CatalogView extends BaseListView {
  templateHeader(items) {
    return `<header class="catalog-header"><h2>Catálogo (${items.length})</h2></header>`;
  }

  templateItem(p) {
    return `<article class="product" data-id="${p.id}">
<img loading="lazy" src="${p.imageUrl}" alt="${p.title}">
<h3>${p.title}</h3>
<p>${p.currency} ${p.price.toFixed(2)}</p>
<button class="btn-add" data-id="${p.id}">Adicionar</button>
</article>`;
  }

  afterRender(items) {
    this.container.querySelectorAll('.btn-add').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const product = items.find((p) => p.id === id);
        eventBus.publish(Topics.CART_ADD, { product, qty: 1 });
      });
    });
  }
}
