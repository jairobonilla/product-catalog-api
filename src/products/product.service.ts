import type { Product } from './product.js';
import { ProductRepository } from './product.repository.js';

export class ProductService {
  constructor(private readonly repository: ProductRepository) {}

  listProducts(category?: string): Product[] {
    const products = this.repository.findAll();
    if (category) {
      const upperCategory = category.toUpperCase();
      return products.filter((product) => product.category.toUpperCase() === upperCategory);
    }
    return products;
  }

  getProduct(id: string): Product | undefined {
    return this.repository.findById(id);
  }
}
