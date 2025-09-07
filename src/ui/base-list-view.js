export class BaseListView {
  constructor({ container }) {
    this.container = container;
  }

  async render(items) {
    // Template Method
    this.beforeRender?.(items);
    const html = [
      this.templateHeader?.(items) || '',
      '<section class="list">',
      items.map((it) => this.templateItem(it)).join(''),
      '</section>',
      this.templateFooter?.(items) || '',
    ].join('');
    this.container.innerHTML = html;
    this.afterRender?.(items);
  }

  // Hooks a serem sobrescritos
  templateItem(_) {
    throw new Error('templateItem deve ser implementado');
  }
}
