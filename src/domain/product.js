export class Product {
  constructor({
    id,
    title,
    price,
    currency = 'BRL',
    category,
    imageUrl,
    stock = 0,
  }) {
    this.id = String(id);
    this.title = title;
    this.price = Number(price);
    this.currency = currency;
    this.category = category;
    this.imageUrl = imageUrl;
    this.stock = Number.isFinite(stock) ? stock : 0;
  }
}
