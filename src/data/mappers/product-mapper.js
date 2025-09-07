import { Product } from '../../domain/product.js';
export const ProductMapper = {
  toDomain(dto) {
    return new Product({
      id: dto.id,
      title: dto.title,
      price: dto.price,
      currency: dto.currency || 'BRL',
      category: dto.category,
      imageUrl: dto.image || dto.imageUrl,
      stock: dto.stock ?? 0,
    });
  },
};
