import { test, expect } from '@playwright/test';

// User end-to-end tests

test.describe('User Profile', () => {
  test('User can update profile', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Test1234!');
    await page.click('button[type="submit"]');
    await page.goto('http://localhost:3000/profile');
    await page.fill('input[name="bio"]', 'This is my updated bio.');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Profile updated successfully')).toBeVisible();
  });

  test('User can view another user profile', async ({ page }) => {
    await page.goto('http://localhost:3000/users/2');
    await expect(page.locator('h1')).toContainText('User Profile');
  });
});