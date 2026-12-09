import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import type { PieLabelRenderProps } from "recharts";

import type { CategorySummary } from "../../../types/household";
import { CATEGORY_COLORS, DEFAULT_CATEGORY_COLOR } from "./colorParams";

export default function CategorySummarySection({
  summaries,
}: {
  summaries: CategorySummary[];
}) {
  // 円グラフ・集計表で使用するデータを生成
  const chartData = summaries.map((summary) => ({
    id: summary.categoryId,
    name: summary.categoryName,
    value: Number(summary.totalAmount),
    color: CATEGORY_COLORS[summary.categoryName] ?? DEFAULT_CATEGORY_COLOR,
  }));

  // 支出合計
  let totalAmount = 0;
  for (const item of chartData) {
    totalAmount += item.value;
  }

  return (
    <section>
      <h2 className="text-xl font-semibold text-center mb-8">カテゴリ別支出</h2>

      {totalAmount === 0 ? (
        <p className="text-gray-500 text-center py-12">
          この月の支出データはありません。
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
          {/* 円グラフ */}
          <div className="w-full max-w-lg h-80 mx-auto">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius="65%"
                  startAngle={90}
                  endAngle={-270}
                  labelLine={true}
                  label={({ percent }) =>
                    `${((percent ?? 0) * 100).toFixed(1)}%`
                  }
                  fontSize={12}
                >
                  {chartData.map(({ id, color }) => (
                    <Cell key={id} fill={color} />
                  ))}
                </Pie>

                <Legend
                  verticalAlign="top"
                  align="center"
                  layout="horizontal"
                  iconType="square"
                  iconSize={10}
                  wrapperStyle={{
                    fontSize: 12,
                    paddingBottom: 16,
                  }}
                />

                <Tooltip
                  formatter={(value) => `${Number(value).toLocaleString()}円`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* カテゴリ別支出一覧 */}
          <div className="overflow-hidden border border-gray-200 rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left font-medium px-4 py-3">カテゴリ</th>

                  <th className="text-right font-medium px-4 py-3">支出額</th>
                </tr>
              </thead>

              <tbody>
                {chartData.map((item) => (
                  <tr key={item.id} className="border-t border-gray-200">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="w-3 h-3 rounded-sm shrink-0"
                          style={{
                            backgroundColor: item.color,
                          }}
                        />

                        {item.name}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-right">
                      {item.value.toLocaleString()}円
                    </td>
                  </tr>
                ))}
              </tbody>

              <tfoot className="bg-gray-50 font-semibold">
                <tr className="border-t border-gray-200">
                  <td className="px-4 py-3">合計</td>

                  <td className="px-4 py-3 text-right">
                    {totalAmount.toLocaleString()}円
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
