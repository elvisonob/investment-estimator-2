import { calculateInvestmentResults } from './investment';

test('calculates the investment value correctly after one year', () => {
  const investmentInput = {
    initialInvestment: 1000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 1,
  };

  const investmentValue = calculateInvestmentResults(investmentInput);
  expect(investmentValue[0].valueEndOfYear).toEqual(2260);
});

test('calculates invested capital correctly after 10 years', () => {
  const investmentInput = {
    initialInvestment: 1000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  };

  const investmentValue = calculateInvestmentResults(investmentInput);
  expect(investmentValue[9].investedCapital).toEqual(13000);
});

test('calculates the total Interest correctly after 10 years', () => {
  const investmentInput = {
    initialInvestment: 1000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  };

  const investmentValue = calculateInvestmentResults(investmentInput);
  expect(investmentValue[9].totalInterest).toBeCloseTo(4607.8016);
});
