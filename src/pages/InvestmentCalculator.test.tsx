import { render, screen } from '@testing-library/react';
import user from '@testing-library/user-event';
import InvestmentCalculator from './InvestmentCalculator';

test('displays all investment input fields on initial render', () => {
  render(<InvestmentCalculator />);
  const initialInvestment = screen.getByRole('spinbutton', {
    name: /initial investment/i,
  });
  const annualInvestment = screen.getByRole('spinbutton', {
    name: /annual investment/i,
  });
  const expectedReturn = screen.getByRole('spinbutton', {
    name: /expected return/i,
  });
  const duration = screen.getByRole('spinbutton', { name: /duration/i });
  expect(initialInvestment).toBeInTheDocument();
  expect(annualInvestment).toBeInTheDocument();
  expect(expectedReturn).toBeInTheDocument();
  expect(duration).toBeInTheDocument();
  expect(duration).toHaveValue(15);
});

test('displays error message when duration is zero', async () => {
  render(<InvestmentCalculator />);

  const durationInput = screen.getByRole('spinbutton', { name: /duration/i });

  await user.clear(durationInput);
  await user.type(durationInput, '0');

  const errorMessage = screen.getByText(
    'Please enter a whole number between 1 and 100 years.',
  );

  expect(errorMessage).toBeInTheDocument();
});

test('displays pagination when the default duration is 15 years', () => {
  //Arrange
  render(<InvestmentCalculator />);
  const prevButton = screen.getByRole('button', { name: /previous/i });
  const nextButton = screen.getByRole('button', { name: /next/i });
  const paginationText = screen.getByText(/page 1 of 2/i);

  //Assert
  expect(prevButton).toBeInTheDocument();
  expect(paginationText).toBeInTheDocument();
  expect(nextButton).toBeInTheDocument();
});

test('displays pagination when duration increases from 10 to 11 years', async () => {
  // Arrange
  render(<InvestmentCalculator />);

  const durationInput = screen.getByRole('spinbutton', { name: /duration/i });

  // Act
  await user.clear(durationInput);
  await user.type(durationInput, '10');

  const prevButton = screen.queryByRole('button', { name: /previous/i });
  const nextButton = screen.queryByRole('button', { name: /next/i });
  const paginationText = screen.queryByText(/page 1 of 2/i);

  // Assert
  expect(prevButton).not.toBeInTheDocument();
  expect(paginationText).not.toBeInTheDocument();
  expect(nextButton).not.toBeInTheDocument();

  // Act
  await user.clear(durationInput);
  await user.type(durationInput, '11');

  const prevButton11 = screen.getByRole('button', { name: /previous/i });
  const nextButton11 = screen.getByRole('button', { name: /next/i });
  const paginationText11 = screen.getByText(/page 1 of 2/i);

  // Assert
  expect(prevButton11).toBeInTheDocument();
  expect(paginationText11).toBeInTheDocument();
  expect(nextButton11).toBeInTheDocument();
});
