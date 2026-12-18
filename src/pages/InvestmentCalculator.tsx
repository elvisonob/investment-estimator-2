import { useState } from 'react';
import Header from '../components/Header';
import UserInput from '../components/UserInput';
import Results from '../components/Results';
import InvestmentChart from '../components/InvestmentChart';
import InvestmentSummary from '../components/InvestmentSummary';
import { calculateInvestmentResults } from '../util/investment';

const defaultInvestment = {
  initialInvestment: '10000',
  annualInvestment: '1200',
  expectedReturn: '6',
  duration: '15',
};

function InvestmentCalculator() {
  const [userInput, setUserInput] = useState(defaultInvestment);

  function onHandleUserInput(
    investmentDigits: keyof typeof userInput,
    userText: string,
  ) {
    setUserInput((prev) => ({
      ...prev,
      [investmentDigits]: userText,
    }));
  }

  function handleReset() {
    setUserInput(defaultInvestment);
  }

  const investmentData = {
    initialInvestment: Number(userInput.initialInvestment),
    annualInvestment: Number(userInput.annualInvestment),
    expectedReturn: Number(userInput.expectedReturn),
    duration: Number(userInput.duration),
  };

  const errors = {
    initialInvestment: '',
    annualInvestment: '',
    expectedReturn: '',
    duration: '',
  };

  if (userInput.initialInvestment === '') {
    errors.initialInvestment = 'Initial investment is required.';
  } else if (investmentData.initialInvestment < 0) {
    errors.initialInvestment = 'Initial investment cannot be negative.';
  }

  if (userInput.annualInvestment === '') {
    errors.annualInvestment = 'Annual investment is required.';
  } else if (investmentData.annualInvestment < 0) {
    errors.annualInvestment = 'Annual investment cannot be negative.';
  }

  if (userInput.expectedReturn === '') {
    errors.expectedReturn = 'Expected return is required.';
  } else if (investmentData.expectedReturn < -100) {
    errors.expectedReturn = 'Expected return cannot be below -100%.';
  }

  if (userInput.duration === '') {
    errors.duration = 'Duration is required.';
  } else if (
    !Number.isInteger(investmentData.duration) ||
    investmentData.duration < 1 ||
    investmentData.duration > 100
  ) {
    errors.duration = 'Please enter a whole number between 1 and 100 years.';
  }

  const inputIsValid = Object.values(errors).every(
    (error: string) => error === '',
  );

  const financialResults = inputIsValid
    ? calculateInvestmentResults(investmentData)
    : [];

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 pb-8">
      <Header />

      <UserInput
        onChange={onHandleUserInput}
        userInput={userInput}
        onReset={handleReset}
        errors={errors}
      />

      {inputIsValid && (
        <>
          <InvestmentSummary financialResults={financialResults} />
          <InvestmentChart financialResults={financialResults} />
          <Results
            key={investmentData.duration}
            financialResults={financialResults}
          />
        </>
      )}
    </div>
  );
}

export default InvestmentCalculator;
