# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/products.api.spec.ts >> API Tests >> should validate single product API response
- Location: tests/api/products.api.spec.ts:19:7

# Error details

```
Error: apiRequestContext.get: getaddrinfo ENOTFOUND fakestoreapi.com
Call log:
  - → GET https://fakestoreapi.com/products/1
    - user-agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.4 Safari/605.1.15
    - accept: */*
    - accept-encoding: gzip,deflate,br

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('API Tests', () => {
  4  |   test('should validate product API response', async ({ request }) => {
  5  |     const response = await request.get('https://fakestoreapi.com/products');
  6  | 
  7  |     expect(response.status()).toBe(200);
  8  | 
  9  |     const products = await response.json();
  10 | 
  11 |     expect(Array.isArray(products)).toBeTruthy();
  12 |     expect(products.length).toBeGreaterThan(0);
  13 |     expect(products[0]).toHaveProperty('id');
  14 |     expect(products[0]).toHaveProperty('title');
  15 |     expect(products[0]).toHaveProperty('price');
  16 |     expect(products[0]).toHaveProperty('category');
  17 |   });
  18 | 
  19 |   test('should validate single product API response', async ({ request }) => {
> 20 |     const response = await request.get('https://fakestoreapi.com/products/1');
     |                                    ^ Error: apiRequestContext.get: getaddrinfo ENOTFOUND fakestoreapi.com
  21 | 
  22 |     expect(response.ok()).toBeTruthy();
  23 | 
  24 |     const product = await response.json();
  25 | 
  26 |     expect(product.id).toBe(1);
  27 |     expect(product.title).toBeTruthy();
  28 |     expect(product.price).toBeGreaterThan(0);
  29 |   });
  30 | });
```