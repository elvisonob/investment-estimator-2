import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

import { calculateInvestmentResults, formatter } from '../util/investment';

type InvestmentChartProps = {
  financialResults: ReturnType<typeof calculateInvestmentResults>;
};

export default function InvestmentChart({
  financialResults,
}: InvestmentChartProps) {
  return (
    <section className="w-full my-6 p-4 md:p-6 rounded-lg bg-white dark:bg-[#263a33] shadow-sm dark:shadow-none">
      <h2 className="text-lg font-bold mb-6 text-gray-900 dark:text-[#e1eeeb]">
        Projected Investment Growth
      </h2>

      <div className="w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={financialResults}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />

            <XAxis dataKey="year" stroke="var(--chart-axis)" minTickGap={25} />

            <YAxis
              stroke="var(--chart-axis)"
              tickFormatter={(value) => formatter.format(value)}
              width={85}
            />

            <Tooltip
              formatter={(value) => formatter.format(Number(value))}
              contentStyle={{
                backgroundColor: 'var(--chart-tooltip)',
                borderColor: 'var(--chart-border)',
                color: 'var(--chart-axis)',
                borderRadius: '8px',
              }}
            />

            <Legend />

            <Line
              type="monotone"
              dataKey="valueEndOfYear"
              name="Investment Value"
              stroke="var(--chart-investment)"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="investedCapital"
              name="Invested Capital"
              stroke="var(--chart-capital)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
