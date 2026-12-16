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
  'w-full px-4 py-3 rounded-lg bg-[#183a32] border border-[#487d6d] text-white text-base font-medium outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-colors duration-200';

function UserInput({ onChange, userInput }: UserInputProps) {
  return (
    <section className="w-full my-6 p-6 rounded-xl bg-gradient-to-br from-[#254c40] to-[#1c382f] border border-[#376353] shadow-lg space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <p>
          <Label htmlFor="expectedReturn">Expected Return (%)</Label>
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
          <Label htmlFor="duration">Duration (Years)</Label>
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
