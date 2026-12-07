import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { CATEGORY_COLORS, DEFAULT_CATEGORY_COLOR } from "./colorParameters";

export default function CategorySummarySection({ summaries }) {
  // 円グラフ・集計表で使用するデータを生成
  const chartData = summaries.map((summary) => ({
    id: summary.category_id,
    name: summary.category_name,
    value: Number(summary.total_amount),
    color: CATEGORY_COLORS[summary.category_name] ?? DEFAULT_CATEGORY_COLOR,
  }));

  // 支出合計
  const totalAmount = chartData.reduce((total, item) => total + item.value, 0);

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
          <div className="w-full max-w-xs h-64 mx-auto">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="55%"
                  outerRadius="80%"
                  startAngle={90}
                  endAngle={-270}
                >
                  {chartData.map(({ id, color }) => (
                    <Cell key={id} fill={color} />
                  ))}
                </Pie>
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
