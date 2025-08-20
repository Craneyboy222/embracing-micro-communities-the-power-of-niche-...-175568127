import { test, expect } from '@playwright/test';

test.describe('End-to-End Tests', () => {
  test('User registration and login', async ({ page }) => {
    await page.goto('http://localhost:3000/register');
    await page.fill('input[name="username"]', 'e2eUser');
    await page.fill('input[name="email"]', 'e2e@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');

    await page.goto('http://localhost:3000/login');
    await page.fill('input[name="email"]', 'e2e@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');

    const welcomeMessage = await page.textContent('h1');
    expect(welcomeMessage).toBe('Welcome, e2eUser');
  });

  test('Create and view community', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.fill('input[name="email"]', 'e2e@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');

    await page.goto('http://localhost:3000/communities/new');
    await page.fill('input[name="name"]', 'E2E Community');
    await page.fill('textarea[name="description"]', 'This is an E2E test community');
    await page.click('button[type="submit"]');

    const communityName = await page.textContent('h1');
    expect(communityName).toBe('E2E Community');
  });
});