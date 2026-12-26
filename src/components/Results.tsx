import { calculateInvestmentResults } from '../util/investment';
import { formatter } from '../util/investment';
import { useState } from 'react';

type ResultProps = {
  financialResults: ReturnType<typeof calculateInvestmentResults>;
};

function Results({ financialResults }: ResultProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  const totalPages = Math.ceil(financialResults.length / rowsPerPage);

  const startIndex = (currentPage - 1) * rowsPerPage;

  const paginatedResults = financialResults.slice(
    startIndex,
    startIndex + rowsPerPage,
  );
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[500px] my-4 table-fixed border-separate border-spacing-x-4 border-spacing-y-3 text-center">
        <thead className="text-xs text-emerald-800 dark:text-[#83e6c0]">
          <tr>
            <th>Year</th>
            <th>Investment Value</th>
            <th>Interest (Year)</th>
            <th>Total Interest</th>
            <th>Invested Capital</th>
          </tr>
        </thead>
        <tbody className="font-roboto text-sm text-gray-800 dark:text-[#c2e9e0]">
          {paginatedResults.map((yearData) => {
            return (
              <tr key={yearData.year}>
                <td>{yearData.year}</td>
                <td>{formatter.format(yearData.valueEndOfYear)}</td>
                <td>{formatter.format(yearData.interest)}</td>
                <td>{formatter.format(yearData.totalInterest)}</td>
                <td>{formatter.format(yearData.investedCapital)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 my-6">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="px-4 py-2 rounded bg-[#307e6c] disabled:opacity-40"
          >
            Previous
          </button>

          <span className="text-sm">
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="px-4 py-2 rounded bg-emerald-700 text-white dark:bg-[#307e6c] dark:text-[#e1eeeb] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Results;
