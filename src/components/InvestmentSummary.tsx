import { calculateInvestmentResults, formatter } from '../util/investment';

type InvestmentSummaryProps = {
  financialResults: ReturnType<typeof calculateInvestmentResults>;
};

export default function InvestmentSummary({
  financialResults,
}: InvestmentSummaryProps) {
  const finalYear = financialResults[financialResults.length - 1];

  if (!finalYear) return null;

  return (
    <section className="my-6">
      <h2 className="text-xl font-bold mb-4">
        After {finalYear.year} {finalYear.year === 1 ? 'year' : 'years'}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-emerald-100 dark:bg-[#15543b] border-2 border-emerald-500 dark:border-emerald-400 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-emerald-900 dark:text-emerald-100">
            Projected Value
          </h3>
          <p className="text-2xl lg:text-3xl font-bold mt-2 text-gray-900 dark:text-white break-words">
            {formatter.format(finalYear.valueEndOfYear)}
          </p>
        </div>

        <div className="bg-white dark:bg-[#263a33] border border-emerald-200 dark:border-[#376353] rounded-xl p-5 shadow-sm dark:shadow-none">
          <h3 className="text-sm font-semibold text-emerald-900 dark:text-emerald-100">
            Invested Capital
          </h3>
          <p className="text-2xl lg:text-3xl font-bold mt-2 text-gray-900 dark:text-white break-words">
            {formatter.format(finalYear.investedCapital)}
          </p>
        </div>

        <div className="bg-white dark:bg-[#263a33] border border-emerald-200 dark:border-[#376353] rounded-xl p-5 shadow-sm dark:shadow-none">
          <h3 className="text-sm font-semibold text-emerald-900 dark:text-emerald-100">
            Total Interest
          </h3>
          <p className="text-2xl lg:text-3xl font-bold mt-2 text-emerald-700 dark:text-emerald-300 break-words">
            {formatter.format(finalYear.totalInterest)}
          </p>
        </div>
      </div>
    </section>
  );
}
