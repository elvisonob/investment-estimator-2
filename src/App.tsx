import { useState } from 'react';
import Header from './components/Header';
import UserInput from './components/UserInput';
import Results from './components/Results';
import { calculateInvestmentResults } from './util/investment';
import InvestmentChart from './components/InvestmentChart';
import InvestmentSummary from './components/InvestmentSummary';

const defaultInvestment = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 15,
};

function App() {
  const [userInput, setUserInput] = useState(defaultInvestment);

  function handleReset() {
    setUserInput(defaultInvestment);
  }

  function onHandleUserInput(
    investmentDigits: keyof typeof userInput,
    userText: string,
  ) {
    setUserInput((prev) => {
      return {
        ...prev,
        [investmentDigits]: +userText,
      };
    });
  }

  const inputIsValid =
    Number.isInteger(userInput.duration) &&
    userInput.duration >= 1 &&
    userInput.duration <= 100;

  const financialResults = inputIsValid
    ? calculateInvestmentResults(userInput)
    : [];

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 pb-8">
      <Header />
      <UserInput
        onChange={onHandleUserInput}
        userInput={userInput}
        onReset={handleReset}
      />

      {!inputIsValid && (
        <p className="text-center">
          Please enter a whole number between 1 and 100 years.
        </p>
      )}

      {inputIsValid && (
        <>
          <InvestmentSummary financialResults={financialResults} />
          <InvestmentChart financialResults={financialResults} />
          <Results
            key={userInput.duration}
            financialResults={financialResults}
          />
        </>
      )}
    </div>
  );
}

export default App;
