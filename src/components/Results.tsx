import { calculateInvestmentResults } from '../util/investment';
import { formatter } from '../util/investment';

type ResultProps = {
  userInput: {
    initialInvestment: number;
    annualInvestment: number;
    expectedReturn: number;
    duration: number;
  };
};

function Results({ userInput }: ResultProps) {
  const financialResults = calculateInvestmentResults(userInput);

  const initialInvestment =
    financialResults[0].valueEndOfYear -
    financialResults[0].annualInvestment -
    financialResults[0].interest;
  return (
    <div className="overflow-x-auto">
      <table className="min-w-[500px] max-w-[50rem] my-8 mx-auto p-4 table-fixed border-separate border-spacing-4 text-right">
        <thead className="text-[0.7rem] text-[#83e6c0]">
          <tr>
            <th>Year</th>
            <th>Investment Value</th>
            <th>Interest (Year)</th>
            <th>Total Interest</th>
            <th>Invested Capital</th>
          </tr>
        </thead>
        <tbody className="font-roboto text-[0.85rem] text-[#c2e9e0]">
          {financialResults.map((yearData) => {
            const totalInterest =
              yearData.valueEndOfYear -
              yearData.annualInvestment * yearData.year -
              initialInvestment;

            const investedCapital = yearData.valueEndOfYear - totalInterest;

            return (
              <tr key={yearData.year}>
                <td>{yearData.year}</td>
                <td>{formatter.format(yearData.valueEndOfYear)}</td>
                <td>{formatter.format(yearData.interest)}</td>
                <td>{formatter.format(totalInterest)}</td>
                <td>{formatter.format(investedCapital)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Results;
