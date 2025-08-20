import { test, expect } from '@playwright/test';

// Authentication end-to-end tests

test.describe('Authentication', () => {
  test('User can register', async ({ page }) => {
    await page.goto('http://localhost:3000/register');
    await page.fill('input[name="username"]', 'testuser');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Test1234!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('http://localhost:3000/profile');
  });

  test('User can login', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Test1234!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('http://localhost:3000/profile');
  });
});