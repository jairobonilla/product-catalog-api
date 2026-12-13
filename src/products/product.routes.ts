import { Router } from 'express';
import { ProductService } from './product.service.js';

export function productRoutes(service: ProductService): Router {
  const router = Router();

  router.get('/', (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    res.json(service.listProducts(category));
  });

  router.get('/:id', (req, res) => {
    const product = service.getProduct(req.params.id);
    if (!product) {
      res.status(404).json({ error: 'NOT_FOUND', message: `Product ${req.params.id} not found` });
      return;
    }
    res.json(product);
  });

  return router;
}
