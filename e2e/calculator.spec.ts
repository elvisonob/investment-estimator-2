import { test, expect } from '@playwright/test';

test('displays all investment inputs with their default values on initial render', async ({
  page,
}) => {
  await page.goto('/calculator');
  const initialInvestment = page.getByRole('spinbutton', {
    name: /initial investment/i,
  });
  const annualInvestment = page.getByRole('spinbutton', {
    name: /annual investment/i,
  });
  const expectedReturn = page.getByRole('spinbutton', {
    name: /expected return/i,
  });
  const duration = page.getByRole('spinbutton', { name: /duration/i });
  await expect(initialInvestment).toBeVisible();
  await expect(annualInvestment).toBeVisible();
  await expect(expectedReturn).toBeVisible();
  await expect(duration).toBeVisible();
  await expect(duration).toHaveValue('15');
  await expect(initialInvestment).toHaveValue('10000');
  await expect(annualInvestment).toHaveValue('1200');
  await expect(expectedReturn).toHaveValue('6');
});

test('displays error message when duration is zero', async ({ page }) => {
  await page.goto('/calculator');

  const durationInput = page.getByRole('spinbutton', { name: /duration/i });

  await durationInput.fill('0');

  const errorMessage = page.getByRole('alert');

  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toHaveText(
    'Please enter a whole number between 1 and 100 years.',
  );
});

test('displays pagination when the default duration is 15 years', async ({
  page,
}) => {
  //Arrange
  await page.goto('/calculator');
  const prevButton = page.getByRole('button', { name: /previous/i });
  const nextButton = page.getByRole('button', { name: /next/i });
  const paginationText = page.getByText(/page 1 of 2/i);

  //Assert
  await expect(prevButton).toBeVisible();
  await expect(paginationText).toBeVisible();
  await expect(nextButton).toBeVisible();
});

test('displays pagination when duration increases from 10 to 11 years', async ({
  page,
}) => {
  // Arrange
  await page.goto('/calculator');

  const durationInput = page.getByRole('spinbutton', { name: /duration/i });
  const prevButton = page.getByRole('button', { name: /previous/i });
  const nextButton = page.getByRole('button', { name: /next/i });
  const paginationText = page.getByText(/page 1 of 2/i);

  // Act
  await durationInput.fill('10');

  // Assert
  await expect(prevButton).not.toBeAttached();
  await expect(paginationText).not.toBeAttached();
  await expect(nextButton).not.toBeAttached();

  // Act

  await durationInput.fill('11');

  // Assert
  await expect(prevButton).toBeVisible();
  await expect(paginationText).toBeVisible();
  await expect(nextButton).toBeVisible();
});
