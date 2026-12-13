import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { ProductRepository } from '../src/products/product.repository.js';
import type { Product } from '../src/products/product.js';

const fixtures: Product[] = [
  { id: '1', name: 'Dog Food', description: 'Dry food', category: 'DOG', price: 30 },
  { id: '2', name: 'Cat Toy', description: 'Feather wand', category: 'CAT', price: 5 },
];

const app = createApp(new ProductRepository(fixtures));

describe('GET /api/products', () => {
  it('returns all products', async () => {
    const res = await request(app).get('/api/products');
    expect(res.status).toBe(200);
    expect(res.body).toEqual(fixtures);
  });

  describe('with category query parameter', () => {
    it('returns only products belonging to the requested category (exact match)', async () => {
      const res = await request(app).get('/api/products?category=DOG');
      expect(res.status).toBe(200);
      expect(res.body).toEqual([fixtures[0]]);
    });

    it('performs case-insensitive matching', async () => {
      const resLower = await request(app).get('/api/products?category=dog');
      expect(resLower.status).toBe(200);
      expect(resLower.body).toEqual([fixtures[0]]);

      const resMixed = await request(app).get('/api/products?category=DoG');
      expect(resMixed.status).toBe(200);
      expect(resMixed.body).toEqual([fixtures[0]]);
    });

    it('returns an empty list when no products match', async () => {
      const resEmpty = await request(app).get('/api/products?category=SMALL_PET');
      expect(resEmpty.status).toBe(200);
      expect(resEmpty.body).toEqual([]);

      const resUnknown = await request(app).get('/api/products?category=UNKNOWN');
      expect(resUnknown.status).toBe(200);
      expect(resUnknown.body).toEqual([]);
    });

    it('ignores invalid query format (e.g. array of categories) and returns all products', async () => {
      const resArray = await request(app).get('/api/products?category=DOG&category=CAT');
      expect(resArray.status).toBe(200);
      expect(resArray.body).toEqual(fixtures);
    });
  });
});

describe('GET /api/products/:id', () => {
  it('returns the product when it exists', async () => {
    const res = await request(app).get('/api/products/2');
    expect(res.status).toBe(200);
    expect(res.body).toEqual(fixtures[1]);
  });

  it('returns 404 when the product does not exist', async () => {
    const res = await request(app).get('/api/products/999');
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('NOT_FOUND');
  });
});

describe('GET /health', () => {
  it('reports UP', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'UP' });
  });
});

describe('default seed data', () => {
  it('serves the seeded catalog', async () => {
    const res = await request(createApp()).get('/api/products');
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });
});
