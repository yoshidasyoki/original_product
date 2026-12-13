import type { MonthlySummary } from "../../../types/household";

export default function MonthlySummarySection({ summary }: { summary: MonthlySummary }) {
  const { income, expense, balance } = summary;

  const balanceColor = balance >= 0 ? "text-sky-600" : "text-red-500";

  const items = [
    { label: "収入", amount: income },
    { label: "支出", amount: expense, operator: "−" },
    { label: "収支合計", amount: balance, operator: "=", color: balanceColor },
  ];

  return (
    <section className="max-w-2xl mx-auto bg-gray-100 border border-gray-200 rounded-xl px-4 py-5">
      <div className="max-sm:mx-auto max-sm:w-full max-sm:max-w-56 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-around sm:gap-2">
        {items.map(({ label, amount, operator, color }) => (
          <div key={label} className="contents">
            {operator && (
              <span className="hidden sm:block text-gray-500">{operator}</span>
            )}
            <div className="flex items-baseline gap-1 sm:block sm:text-center">
              <p className="mr-auto text-sm text-gray-600">{label}</p>
              <p className={`text-lg sm:text-2xl font-semibold sm:mt-1 ${color ?? ""}`}>
                {Number(amount).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">円</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
