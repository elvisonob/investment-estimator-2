import Label from './Label';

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

const inputClasses =
  'w-full p-2 border border-[#76c0ae] rounded bg-transparent text-[#c2e9e0] text-base';

function UserInput({ onChange, userInput }: UserInputProps) {
  return (
    <section className="p-4 max-w-[30rem] my-8 mx-auto rounded bg-gradient-to-b from-[#307e6c] to-[#2b996d] space-y-6 md:space-y-0">
      <div className="flex flex-col md:flex-row justify-evenly gap-6">
        <p>
          <Label htmlFor="initialInvestment">Initial Investment</Label>
          <input
            id="initialInvestment"
            className={inputClasses}
            type="number"
            onChange={(e) => onChange('initialInvestment', e.target.value)}
            value={userInput.initialInvestment}
            required
          />
        </p>

        <p>
          <Label htmlFor="annualInvestment">Annual Investment</Label>
          <input
            id="annualInvestment"
            className={inputClasses}
            type="number"
            onChange={(e) => onChange('annualInvestment', e.target.value)}
            value={userInput.annualInvestment}
            required
          />
        </p>
      </div>
      <div className="flex flex-col md:flex-row justify-evenly gap-6">
        <p>
          <Label htmlFor="expectedReturn">Expected Return</Label>
          <input
            id="expectedReturn"
            className={inputClasses}
            type="number"
            onChange={(e) => onChange('expectedReturn', e.target.value)}
            value={userInput.expectedReturn}
            required
          />
        </p>

        <p>
          <Label htmlFor="duration">Duration</Label>
          <input
            id="duration"
            className={inputClasses}
            type="number"
            onChange={(e) => onChange('duration', e.target.value)}
            value={userInput.duration}
            required
          />
        </p>
      </div>
    </section>
  );
}

export default UserInput;
