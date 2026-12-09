import {MonthlySummary} from "../../../types/household";

export default function MonthlySummarySection({ summary }: { summary: MonthlySummary }) {
  const { income, expense, balance } = summary;

  const balanceColor = balance >= 0 ? "text-sky-600" : "text-red-500";

  return (
    <section className="max-w-2xl mx-auto bg-gray-100 border border-gray-200 rounded-xl px-4 py-5">
      <div className="flex items-center justify-around gap-2">
        {/* 収入 */}
        <div className="text-center">
          <p className="text-sm text-gray-600">収入</p>

          <p className="text-lg sm:text-2xl font-semibold mt-1">
            {Number(income).toLocaleString()}
          </p>

          <p className="text-xs text-gray-500">円</p>
        </div>

        <span className="text-gray-500">−</span>

        {/* 支出 */}
        <div className="text-center">
          <p className="text-sm text-gray-600">支出</p>

          <p className="text-lg sm:text-2xl font-semibold mt-1">
            {Number(expense).toLocaleString()}
          </p>

          <p className="text-xs text-gray-500">円</p>
        </div>

        <span className="text-gray-500">=</span>

        {/* 収支合計 */}
        <div className="text-center">
          <p className="text-sm text-gray-600">収支合計</p>

          <p
            className={`text-lg sm:text-2xl font-semibold mt-1 ${balanceColor}`}
          >
            {Number(balance).toLocaleString()}
          </p>

          <p className="text-xs text-gray-500">円</p>
        </div>
      </div>
    </section>
  );
}
