// src/main.js
import { ConfigFactory } from './infra/configFactory.js';
import { makeLogger } from './infra/logger.js';
import { EventBus, Topics } from './app/event-bus.js';
import { createHttpClient } from './infra/http.js';
import { ProductRepository } from './data/product-repo.js';
import { MockProductAdapter } from './data/adapters/mock-product-adapter.js';
import { CartRepository } from './data/cart-repo.js';
import { CartService } from './app/cart-service.js';

// 1) Config (Singleton via Factory Method)
export const config = ConfigFactory.create('dev'); // troque para 'prod' em build

// 2) Logger (Facade + Decorator)
export const log = makeLogger({
  level: config.get('logLevel'),
  context: 'VanillaShop',
});

// 3) EventBus (Observer)
export const eventBus = new EventBus();

export { Topics };

// Demonstração mínima de publicação/assinatura
const off = eventBus.subscribe(Topics.CART_ADD, ({ product, qty }) => {
  log.info('SUB', 'cart:add recebido', { productId: product.id, qty });
  // Em etapas futuras chamaremos CartService aqui
});

eventBus.clear(Topics.CART_ADD);
eventBus.subscribe(Topics.CART_ADD, ({ product, qty }) => {
  cartService.addItem(product, qty);
});
// Cancelar assinatura (ex.: quando uma view é destruída)
// off();

// 4) HTTP client montado com Decorator + Proxy
export const http = createHttpClient({
  baseUrl: config.get('apiBaseUrl'),
  logger: log,
  cacheTtlMs: 120_000,
  enableCache: config.get('enableHttpCache'),
  retries: 1,
});

// 5) ProductRepo (Repository + Adapter)
const mockAdapter = new MockProductAdapter(http, ''); // basePath já incluso em baseUrl
export const productRepo = new ProductRepository(mockAdapter);

// 6) CartRepo (Repository + Storage Adapter)
export const cartRepo = new CartRepository(); // usa localStorage por padrão

export const cartService = new CartService();
