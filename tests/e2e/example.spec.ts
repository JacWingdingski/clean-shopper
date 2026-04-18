import { test, expect } from '@playwright/test';

test('home page loads without errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');

  // App name appears in the nav
  await expect(page.getByText('Clean Shopper')).toBeVisible();

  // Main heading is rendered
  await expect(page.getByRole('heading', { name: 'Search Products' })).toBeVisible();

  // Sign in button is present (unauthenticated state)
  await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();

  // No JS errors thrown during load
  expect(errors).toHaveLength(0);
});
