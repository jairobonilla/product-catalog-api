# Product Catalog API

A small, synthetic e-commerce product catalog API. It is the **target application** of the Agentic SDLC proof of concept: an AI agent receives business requirements and changes this repository through pull requests that require human approval.

All data is synthetic.

## Tech stack

- Node.js 24+ (Node 26 LTS in the container image)
- TypeScript, Express 5
- Vitest + Supertest
- Deployed to Google Cloud Run

## Project structure

```
src/
  app.ts                          # Express app factory (routes, middleware)
  server.ts                       # HTTP server entry point (reads PORT)
  products/
    product.ts                    # Product type and categories
    product.repository.ts         # In-memory data access
    product.service.ts            # Business logic
    product.routes.ts             # HTTP routes for /api/products
test/
  products.test.ts                # API tests (Supertest)
```

Layering: `routes → service → repository`. Business rules belong in the service; HTTP concerns (parsing, status codes) belong in routes.

## Running locally

```bash
npm ci
npm test            # run the test suite
npm run typecheck   # type-check sources and tests
npm run build       # compile to dist/
npm start           # serve on http://localhost:8080 (override with PORT)
```

## API

Base path: `/api/products`. All responses are JSON.

### Product

| Field | Type | Description |
|---|---|---|
| `id` | string | Unique product identifier |
| `name` | string | Product name |
| `description` | string | Short description |
| `category` | string | One of `DOG`, `CAT`, `FISH`, `BIRD`, `SMALL_PET` |
| `price` | number | Price in USD |

### `GET /api/products`

Returns all products, optionally filtered by category.

#### Query Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `category` | string | No | Filters products by category. The match is case-insensitive (e.g. `dog`, `DOG`). |

```bash
# Get all products
curl http://localhost:8080/api/products

# Get only products in the DOG category
curl http://localhost:8080/api/products?category=DOG
```

`200 OK`

```json
[
  { "id": "1", "name": "Chicken Recipe Dry Dog Food", "description": "Adult dry dog food, 15 lb bag.", "category": "DOG", "price": 39.99 }
]
```

*Note: If no products match the requested category, an empty list `[]` is returned.*

### `GET /api/products/{id}`

Returns a single product.

- `200 OK`: the product
- `404 Not Found`: `{ "error": "NOT_FOUND", "message": "Product 999 not found" }`

### `GET /health`

Liveness check used by smoke tests. Returns `{ "status": "UP" }`.

## Conventions

- Every behavior change comes with tests in `test/`.
- Keep the API documentation in this README in sync with the code.
- Errors use the shape `{ "error": "<CODE>", "message": "<human readable>" }`.
