import { cartRepo } from '../main.js';
import { eventBus, Topics, log } from '../main.js';

export class CartService {
  // Facade simples (Etapa 4 evolui p/ Command/Memento)
  addItem(product, qty = 1) {
    const cart = cartRepo.getCart();
    const ix = cart.items.findIndex((i) => i.productId === product.id);
    if (ix >= 0) cart.items[ix].qty += qty;
    else
      cart.items.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        currency: product.currency,
        qty,
      });
    cartRepo.saveCart(cart);
    log.info('CART', 'item added', { id: product.id, qty });
    eventBus.publish(Topics.CART_UPDATED, { cart });
    return cart;
  }
}
