import { test, expect } from '@playwright/test';

test('checkout shows success toast', async ({ page }) => {
  await page.goto('/checkout');

  await page.getByTestId('plan-startup').click();
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('Card number').fill('4242424242424242');
  await page.getByLabel('Expiration').fill('12/30');
  await page.getByLabel('CVC').fill('123');

  await page.getByRole('button', { name: 'Pay' }).click();

  await expect(page.locator('.toast-success')).toBeVisible();
});