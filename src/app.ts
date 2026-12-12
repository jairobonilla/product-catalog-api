import express, { type Express } from 'express';
import { ProductRepository } from './products/product.repository.js';
import { ProductService } from './products/product.service.js';
import { productRoutes } from './products/product.routes.js';

export function createApp(repository: ProductRepository = new ProductRepository()): Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());

  // Note: Cloud Run reserves paths ending in "z" (e.g. /healthz), so use /health.
  app.get('/health', (_req, res) => {
    res.json({ status: 'UP' });
  });

  app.use('/api/products', productRoutes(new ProductService(repository)));

  app.use((_req, res) => {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Route not found' });
  });

  return app;
}
