type UserInputData = {
  initialInvestment: number;
  annualInvestment: number;
  expectedReturn: number;
  duration: number;
};

type UserInputProps = {
  userInput: UserInputData;
  onChange: (investmentDigits: keyof UserInputData, userText: string) => void;
};

function UserInput({ onChange, userInput }: UserInputProps) {
  return (
    <div>
      <p>
        <label>Initial Investment</label>
        <input
          type="number"
          onChange={(e) => onChange('initialInvestment', e.target.value)}
          value={userInput.initialInvestment}
        />
      </p>
      <p>
        <label>Annual Investment</label>
        <input
          type="number"
          onChange={(e) => onChange('annualInvestment', e.target.value)}
          value={userInput.annualInvestment}
        />
      </p>
      <p>
        <label>Expected Return</label>
        <input
          type="number"
          onChange={(e) => onChange('expectedReturn', e.target.value)}
          value={userInput.expectedReturn}
        />
      </p>
      <p>
        <label>Duration</label>
        <input
          type="number"
          onChange={(e) => onChange('duration', e.target.value)}
          value={userInput.duration}
        />
      </p>
    </div>
  );
}

export default UserInput;
