import { test, expect } from '@playwright/test';

test.describe('API Tests', () => {
  test('should validate product API response', async ({ request }) => {
    const response = await request.get('https://fakestoreapi.com/products');

    expect(response.status()).toBe(200);

    const products = await response.json();

    expect(Array.isArray(products)).toBeTruthy();
    expect(products.length).toBeGreaterThan(0);
    expect(products[0]).toHaveProperty('id');
    expect(products[0]).toHaveProperty('title');
    expect(products[0]).toHaveProperty('price');
    expect(products[0]).toHaveProperty('category');
  });

  test('should validate single product API response', async ({ request }) => {
    const response = await request.get('https://fakestoreapi.com/products/1');

    expect(response.ok()).toBeTruthy();

    const product = await response.json();

    expect(product.id).toBe(1);
    expect(product.title).toBeTruthy();
    expect(product.price).toBeGreaterThan(0);
  });
});