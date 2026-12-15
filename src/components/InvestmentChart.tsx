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
    <section className="w-full my-6 p-4 md:p-6 rounded-lg bg-[#263a33]">
      <h2 className="text-lg font-bold mb-6">Projected Investment Growth</h2>

      <div className="w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={financialResults}>
            <CartesianGrid strokeDasharray="3 3" stroke="#40554d" />

            <XAxis dataKey="year" stroke="#c2e9e0" minTickGap={25} />

            <YAxis
              stroke="#c2e9e0"
              tickFormatter={(value) => formatter.format(value)}
              width={85}
            />

            <Tooltip
              formatter={(value) => formatter.format(Number(value))}
              contentStyle={{
                backgroundColor: '#1a1f1d',
                borderColor: '#76c0ae',
              }}
            />

            <Legend />

            <Line
              type="monotone"
              dataKey="valueEndOfYear"
              name="Investment Value"
              stroke="#83e6c0"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="investedCapital"
              name="Invested Capital"
              stroke="#7dd3fc"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
