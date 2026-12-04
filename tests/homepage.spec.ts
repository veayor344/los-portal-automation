import { test, expect } from '@playwright/test';

test.describe('Example Homepage Verification', () => {
  test('has title and verifies main heading', async ({ page }) => {
    // Navigate to target URL
    await page.goto('https://playwright.dev/');

    // Assert page title
    await expect(page).toHaveTitle(/Playwright/);

    // Locate an element and assert visibility
    const getStartedLink = page.getByRole('link', { name: 'Get started' });
    await expect(getStartedLink).toBeVisible();

    // Click an element
    await getStartedLink.click();

    // Verify navigation result
    await expect(page).toHaveURL(/.*intro/);
  });
});