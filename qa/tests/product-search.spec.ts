
import { test, expect } from '@playwright/test';

test('Search for an existing product', async ({ page }) => {
  const productName = 'Medusa Sweatpants';

  await page.goto('/');

  await page.getByTestId('nav-menu-button').click();
  await page.getByTestId('store-link').click();

  const searchInput = page.getByTestId('store-search-input');
  const results = page.getByTestId('products-list');

  const unrelatedProduct = results.getByText(
    'Medusa Sweatshirt',
    { exact: true }
  );

  const productLink = results.getByRole('link').filter({
    has: page.getByText(productName, { exact: true }),
  });

  // Verify initial product list
  await expect(unrelatedProduct).toBeVisible();

  // Search for an existing product
  await searchInput.fill(productName);

  await expect(searchInput).toHaveValue(productName);

  await expect(page).toHaveURL(
    url => url.searchParams.get('product[query]') === productName
  );

  // Verify filtered results
  await expect(unrelatedProduct).toBeHidden();
  await expect(productLink).toBeVisible();

  // Open the matching product
  await productLink.click();

  await expect(page).toHaveURL(
    /\/products\/sweatpants(?:[/?#]|$)/
  );

  await expect(
    page.getByRole('heading', {
      level: 1,
      name: productName,
      exact: true,
    })
  ).toBeVisible();
});
