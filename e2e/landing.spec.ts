import { test, expect } from '@playwright/test';

test('displays the landing page on initial render', async ({ page }) => {
  await page.goto('http://localhost:3000/');

  const heading = page.getByRole('heading', {
    name: 'How much could your investments grow?',
  });

  const getStartedLink = page.getByRole('link', { name: /Get Started/i });

  await expect(getStartedLink).toBeVisible();
  await expect(heading).toBeVisible();
});

test('navigates to the calculator when Get Started is clicked', async ({
  page,
}) => {
  await page.goto('http://localhost:3000/');

  const getStartedLink = page.getByRole('link', { name: /Get Started/i });

  await getStartedLink.click();

  await expect(page).toHaveURL('/calculator');

  await expect(
    page.getByRole('spinbutton', { name: /initial Investment/i }),
  ).toBeVisible();
  await expect(
    page.getByRole('spinbutton', { name: /annual Investment/i }),
  ).toBeVisible();
  await expect(
    page.getByRole('spinbutton', { name: /expected return/i }),
  ).toBeVisible();
  await expect(
    page.getByRole('spinbutton', { name: /duration/i }),
  ).toBeVisible();
});
