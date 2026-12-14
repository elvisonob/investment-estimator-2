import { useState } from 'react';
import Header from './components/Header';
import UserInput from './components/UserInput';
import Results from './components/Results';

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 1000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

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

  const inputIsValid = userInput.duration >= 1;

  return (
    <div className="px-4 md:px-8 lg:px-0">
      <Header />
      <UserInput onChange={onHandleUserInput} userInput={userInput} />
      {!inputIsValid && (
        <p className="text-center">Please enter a duration greater than zero</p>
      )}
      {inputIsValid && <Results userInput={userInput} />}
    </div>
  );
}

export default App;
