import Label from './Label';

type UserInputData = {
  initialInvestment: string;
  annualInvestment: string;
  expectedReturn: string;
  duration: string;
};

type UserInputProps = {
  userInput: UserInputData;
  onChange: (investmentDigits: keyof UserInputData, userText: string) => void;
  onReset: () => void;
  errors: Record<keyof UserInputData, string>;
};

const inputWrapperClasses = (error: string) =>
  `flex items-center gap-2 px-4 rounded-lg bg-white dark:bg-[#183a32] border focus-within:ring-2 ${
    error
      ? 'border-red-500 focus-within:ring-red-400'
      : 'border-emerald-600 dark:border-[#487d6d] focus-within:ring-emerald-400'
  }`;

const inputClasses =
  'w-full min-w-0 py-3 bg-transparent text-gray-900 dark:text-white text-base font-medium outline-none';

const indicatorClasses =
  ' text-emerald-700 dark:text-emerald-300 font-bold shrink-0';

const errorClasses = 'mt-2 text-sm font-medium text-red-700 dark:text-red-300';

function UserInput({ onChange, userInput, onReset, errors }: UserInputProps) {
  return (
    <section className="w-full my-6 p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-[#254c40] dark:to-[#1c382f] border border-emerald-200 dark:border-[#376353] shadow-lg space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-emerald-900 dark:text-emerald-100">
          Investment details
        </h2>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 rounded-full border border-emerald-700 dark:border-emerald-300 px-4 py-2 text-sm font-semibold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-800 focus-visible:ring-2 focus-visible:ring-emerald-500 transition-colors"
        >
          <span aria-hidden="true">↺</span>
          Reset to defaults
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Initial Investment */}
        <div>
          <Label htmlFor="initialInvestment">
            Initial Investment
            <span className="sr-only"> in pounds</span>
          </Label>

          <div className={inputWrapperClasses(errors.initialInvestment)}>
            <span aria-hidden="true" className={indicatorClasses}>
              £
            </span>

            <input
              id="initialInvestment"
              className={inputClasses}
              type="number"
              min="0"
              step="any"
              onChange={(e) => onChange('initialInvestment', e.target.value)}
              value={userInput.initialInvestment}
              aria-invalid={Boolean(errors.initialInvestment)}
              aria-describedby={
                errors.initialInvestment ? 'initialInvestment-error' : undefined
              }
              required
            />
          </div>

          {errors.initialInvestment && (
            <p
              id="initialInvestment-error"
              className={errorClasses}
              role="alert"
            >
              {errors.initialInvestment}
            </p>
          )}
        </div>

        {/* Annual Investment */}
        <div>
          <Label htmlFor="annualInvestment">
            Annual Investment
            <span className="sr-only"> in pounds</span>
          </Label>

          <div className={inputWrapperClasses(errors.annualInvestment)}>
            <span aria-hidden="true" className={indicatorClasses}>
              £
            </span>

            <input
              id="annualInvestment"
              className={inputClasses}
              type="number"
              min="0"
              step="any"
              onChange={(e) => onChange('annualInvestment', e.target.value)}
              value={userInput.annualInvestment}
              aria-invalid={Boolean(errors.annualInvestment)}
              aria-describedby={
                errors.annualInvestment ? 'annualInvestment-error' : undefined
              }
              required
            />
          </div>

          {errors.annualInvestment && (
            <p
              id="annualInvestment-error"
              className={errorClasses}
              role="alert"
            >
              {errors.annualInvestment}
            </p>
          )}
        </div>

        {/* Expected Return */}
        <div>
          <Label htmlFor="expectedReturn">
            Expected Return
            <span className="sr-only"> in percent</span>
          </Label>

          <div className={inputWrapperClasses(errors.expectedReturn)}>
            <input
              id="expectedReturn"
              className={inputClasses}
              type="number"
              min="-100"
              step="any"
              onChange={(e) => onChange('expectedReturn', e.target.value)}
              value={userInput.expectedReturn}
              aria-invalid={Boolean(errors.expectedReturn)}
              aria-describedby={
                errors.expectedReturn ? 'expectedReturn-error' : undefined
              }
              required
            />

            <span aria-hidden="true" className={indicatorClasses}>
              %
            </span>
          </div>

          {errors.expectedReturn && (
            <p id="expectedReturn-error" className={errorClasses} role="alert">
              {errors.expectedReturn}
            </p>
          )}
        </div>

        {/* Duration */}
        <div>
          <Label htmlFor="duration">
            Duration
            <span className="sr-only"> in years</span>
          </Label>

          <div className={inputWrapperClasses(errors.duration)}>
            <input
              id="duration"
              className={inputClasses}
              type="number"
              min="1"
              max="100"
              step="1"
              onChange={(e) => onChange('duration', e.target.value)}
              value={userInput.duration}
              aria-invalid={Boolean(errors.duration)}
              aria-describedby={errors.duration ? 'duration-error' : undefined}
              required
            />

            <span aria-hidden="true" className={indicatorClasses}>
              years
            </span>
          </div>

          {errors.duration && (
            <p id="duration-error" className={errorClasses} role="alert">
              {errors.duration}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default UserInput;
