import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import type { PastSimulationMonthlyResult } from "../../../../types/investment";

export default function AssetChart({
  data,
}: {
  data: PastSimulationMonthlyResult[];
}) {
  return (
    <div className="w-full h-[280px] sm:h-[380px]">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: 0,
            bottom: 10,
          }}
        >
          <defs>
            <linearGradient id="assetGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#328365" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#328365" stopOpacity={0.03} />
            </linearGradient>
          </defs>

          <CartesianGrid vertical={false} stroke="#e5e7eb" />

          <XAxis
            dataKey="month"
            tickFormatter={(value) => value.slice(0, 4)}
            tick={{ fontSize: 12, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
            minTickGap={35}
          />

          <YAxis
            tickFormatter={(value) => (value / 10000).toLocaleString()}
            tick={{ fontSize: 12, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
            width={50}
            domain={[0, "auto"]}
          />

          {/* カーソルを合わせた際に表示される内容を定義 */}
          <Tooltip
            labelFormatter={(value) => String(value).slice(0, 7)}
            formatter={(value, name) => [
              `${Math.round(Number(value)).toLocaleString()}円`,
              name,
            ]}
          />

          <Legend wrapperStyle={{ fontSize: 12 }} />

          <Area
            type="linear"
            dataKey="assetValue"
            name="資産評価額"
            stroke="#328365"
            strokeWidth={2.5}
            fill="url(#assetGradient)"
            dot={false}
            activeDot={{ r: 5 }}
          />

          <Line
            type="linear"
            dataKey="principal"
            name="積立元本"
            stroke="#9ca3af"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
