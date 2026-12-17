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
  onReset: () => void;
};

const inputWrapperClasses =
  'flex items-center gap-2 px-4 rounded-lg bg-[#183a32] border border-[#487d6d] focus-within:ring-2 focus-within:ring-emerald-400';

const inputClasses =
  'w-full min-w-0 py-3 bg-transparent text-white text-base font-medium outline-none';

const indicatorClasses = 'text-emerald-300 font-bold shrink-0';

function UserInput({ onChange, userInput, onReset }: UserInputProps) {
  return (
    <section className="w-full my-6 p-6 rounded-xl bg-gradient-to-br from-[#254c40] to-[#1c382f] border border-[#376353] shadow-lg space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-emerald-100">
          Investment details
        </h2>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 rounded-full border border-emerald-300 px-4 py-2 text-sm font-semibold text-emerald-200 hover:bg-emerald-800 focus-visible:ring-2 focus-visible:ring-emerald-300 transition-colors"
        >
          <span aria-hidden="true">↺</span>
          Reset to defaults
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="initialInvestment">
            Initial Investment
            <span className="sr-only"> in pounds</span>
          </Label>

          <div className={inputWrapperClasses}>
            <span aria-hidden="true" className={indicatorClasses}>
              £
            </span>

            <input
              id="initialInvestment"
              className={inputClasses}
              type="number"
              onChange={(e) => onChange('initialInvestment', e.target.value)}
              value={userInput.initialInvestment}
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="annualInvestment">
            Annual Investment
            <span className="sr-only"> in pounds</span>
          </Label>

          <div className={inputWrapperClasses}>
            <span aria-hidden="true" className={indicatorClasses}>
              £
            </span>

            <input
              id="annualInvestment"
              className={inputClasses}
              type="number"
              onChange={(e) => onChange('annualInvestment', e.target.value)}
              value={userInput.annualInvestment}
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="expectedReturn">
            Expected Return
            <span className="sr-only"> in percent</span>
          </Label>

          <div className={inputWrapperClasses}>
            <input
              id="expectedReturn"
              className={inputClasses}
              type="number"
              step="any"
              onChange={(e) => onChange('expectedReturn', e.target.value)}
              value={userInput.expectedReturn}
              required
            />

            <span aria-hidden="true" className={indicatorClasses}>
              %
            </span>
          </div>
        </div>

        <div>
          <Label htmlFor="duration">
            Duration
            <span className="sr-only"> in years</span>
          </Label>

          <div className={inputWrapperClasses}>
            <input
              id="duration"
              className={inputClasses}
              type="number"
              min="1"
              max="100"
              step="1"
              onChange={(e) => onChange('duration', e.target.value)}
              value={userInput.duration}
              required
            />

            <span aria-hidden="true" className={indicatorClasses}>
              years
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UserInput;
