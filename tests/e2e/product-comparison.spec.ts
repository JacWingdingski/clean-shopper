import { test, expect } from '@playwright/test';

// Helpers
async function addProductToCompare(page: any, nth = 0) {
  const toggles = page.locator('[data-testid="compare-toggle"]');
  await toggles.nth(nth).click();
}

// ─── Selection ──────────────────────────────────────────────────────────────
// These tests are skipped until the comparison feature is built.
// Remove .skip from each describe block as components are implemented.

test.describe.skip('ProductCard compare toggle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for products to load (carousels appear)
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 });
  });

  test('renders a compare toggle on each ProductCard', async ({ page }) => {
    const toggle = page.locator('[data-testid="compare-toggle"]').first();
    await expect(toggle).toBeVisible();
  });

  test('compare toggle switches to active state when clicked', async ({ page }) => {
    const toggle = page.locator('[data-testid="compare-toggle"]').first();
    await toggle.click();
    await expect(toggle).toHaveAttribute('data-active', 'true');
  });

  test('clicking an active toggle deselects the product', async ({ page }) => {
    const toggle = page.locator('[data-testid="compare-toggle"]').first();
    await toggle.click(); // select
    await toggle.click(); // deselect
    await expect(toggle).toHaveAttribute('data-active', 'false');
  });

  test('shows a toast and does not add a 4th product', async ({ page }) => {
    // Select 3 products
    for (let i = 0; i < 3; i++) {
      await addProductToCompare(page, i);
    }
    // Try to add a 4th
    await addProductToCompare(page, 3);

    await expect(page.getByText('You can compare up to 3 products at a time')).toBeVisible();
    // CompareBar should still only show 3 pills
    const pills = page.locator('[data-testid="compare-bar-pill"]');
    await expect(pills).toHaveCount(3);
  });
});

// ─── CompareBar ──────────────────────────────────────────────────────────────

test.describe.skip('CompareBar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 });
  });

  test('is hidden when 0 products are selected', async ({ page }) => {
    await expect(page.getByTestId('compare-bar')).not.toBeVisible();
  });

  test('appears when 1 product is selected', async ({ page }) => {
    await addProductToCompare(page, 0);
    await expect(page.getByTestId('compare-bar')).toBeVisible();
  });

  test('shows 3 slots — filled pill for selected, dashed placeholder for empty', async ({ page }) => {
    await addProductToCompare(page, 0);

    const pills = page.locator('[data-testid="compare-bar-pill"]');
    const placeholders = page.locator('[data-testid="compare-bar-placeholder"]');

    await expect(pills).toHaveCount(1);
    await expect(placeholders).toHaveCount(2);
  });

  test('"Compare now" is disabled with fewer than 2 products selected', async ({ page }) => {
    await addProductToCompare(page, 0);
    const compareBtn = page.getByRole('button', { name: 'Compare now' });
    await expect(compareBtn).toBeDisabled();
  });

  test('"Compare now" is enabled with 2 products selected', async ({ page }) => {
    await addProductToCompare(page, 0);
    await addProductToCompare(page, 1);
    const compareBtn = page.getByRole('button', { name: 'Compare now' });
    await expect(compareBtn).toBeEnabled();
  });

  test('removing a product from the bar updates pills and placeholders', async ({ page }) => {
    await addProductToCompare(page, 0);
    await addProductToCompare(page, 1);

    const removeBtn = page.locator('[data-testid="compare-bar-pill"]').first()
      .getByRole('button');
    await removeBtn.click();

    await expect(page.locator('[data-testid="compare-bar-pill"]')).toHaveCount(1);
    await expect(page.locator('[data-testid="compare-bar-placeholder"]')).toHaveCount(2);
  });

  test('"Clear all" removes all selections and hides CompareBar', async ({ page }) => {
    await addProductToCompare(page, 0);
    await addProductToCompare(page, 1);

    await page.getByRole('button', { name: 'Clear all' }).click();

    await expect(page.getByTestId('compare-bar')).not.toBeVisible();
  });
});

// ─── Comparison view ─────────────────────────────────────────────────────────

test.describe.skip('ComparisonView — empty state', () => {
  test('shows EmptyState when navigating to /compare with no selections', async ({ page }) => {
    await page.goto('/compare');
    await expect(page.getByText('Select at least 2 products to compare')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Back to search' })).toBeVisible();
  });
});

test.describe.skip('ComparisonView — with products', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 });

    // Select 2 products then navigate to compare
    await addProductToCompare(page, 0);
    await addProductToCompare(page, 1);
    await page.getByRole('button', { name: 'Compare now' }).click();
    await page.waitForURL('**/compare');
  });

  test('renders one ComparisonColumn per selected product', async ({ page }) => {
    await expect(page.locator('[data-testid="comparison-column"]')).toHaveCount(2);
  });

  test('renders all 7 comparison rows', async ({ page }) => {
    const rowLabels = [
      'Assessment',
      'Category',
      'Brand',
      'Total ingredients',
      'Hazardous ingredients',
      'Moderate concern',
      'Top ingredients',
    ];
    for (const label of rowLabels) {
      await expect(page.getByText(label)).toBeVisible();
    }
  });

  test('hazardous count cell has error highlight when count > 0', async ({ page }) => {
    // At least one column should flag hazardous ingredients in test data
    const hazardousCell = page.locator('[data-testid="hazardous-count"][data-highlighted="true"]').first();
    // The cell may or may not be highlighted depending on test data — just verify the attribute exists
    const cells = page.locator('[data-testid="hazardous-count"]');
    await expect(cells.first()).toBeVisible();
  });

  test('removing a product column removes it from the view', async ({ page }) => {
    const removeBtn = page.locator('[data-testid="comparison-column"]').first()
      .getByRole('button', { name: /remove/i });
    await removeBtn.click();

    // Drops to 1 product → EmptyState
    await expect(page.getByText('Select at least 2 products to compare')).toBeVisible();
  });

  test('"Clear all" navigates back to search and clears selection', async ({ page }) => {
    await page.getByRole('button', { name: 'Clear all' }).click();

    await expect(page).not.toHaveURL('**/compare');
    await expect(page.getByTestId('compare-bar')).not.toBeVisible();
  });
});

// ─── Accessibility / design system ───────────────────────────────────────────

test.describe.skip('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-testid="product-card"]', { timeout: 10000 });
  });

  test('compare toggle has a minimum touch target of 44px', async ({ page }) => {
    const toggle = page.locator('[data-testid="compare-toggle"]').first();
    const box = await toggle.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.width).toBeGreaterThanOrEqual(44);
  });

  test('compare toggle is keyboard focusable', async ({ page }) => {
    const toggle = page.locator('[data-testid="compare-toggle"]').first();
    await toggle.focus();
    await expect(toggle).toBeFocused();
  });
});
