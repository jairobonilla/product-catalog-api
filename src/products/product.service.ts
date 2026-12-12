import type { Product } from './product.js';
import { ProductRepository } from './product.repository.js';

export class ProductService {
  constructor(private readonly repository: ProductRepository) {}

  listProducts(): Product[] {
    return this.repository.findAll();
  }

  getProduct(id: string): Product | undefined {
    return this.repository.findById(id);
  }
}
