import Button from "../../../../components/Button";

const currentYear = new Date().getFullYear();

const years = Array.from(
  { length: currentYear - 2000 + 1 },
  (_, i) => 2000 + i,
);

const months = Array.from({ length: 12 }, (_, i) => i + 1);

const selectClassName = `
  w-full border border-gray-300 rounded-full
  px-4 py-2 text-sm bg-white
  focus:outline-none focus:border-theme-300
`;

export default function PastSimulationForm({
  form,
  onChange,
  onSubmit,
  isLoading,
  errors,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="max-w-2xl mx-auto space-y-6 p-4 sm:p-6"
    >
      {/* 毎月の積立額 */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <label
            htmlFor="monthlyAmount"
            className="text-sm font-medium text-gray-600"
          >
            毎月の積立額
          </label>

          <span className="text-xl font-bold">
            {form.monthlyAmount.toLocaleString()}円
          </span>
        </div>

        <input
          id="monthlyAmount"
          type="range"
          min={1000}
          max={100000}
          step={1000}
          value={form.monthlyAmount}
          onChange={(e) => onChange("monthlyAmount", Number(e.target.value))}
          className="w-full accent-theme-400 cursor-pointer"
        />

        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>1,000円</span>
          <span>5万円</span>
          <span>10万円</span>
        </div>
      </div>

      {/* 積立期間 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {[
          { label: "積立開始年月", prefix: "start" },
          { label: "積立終了年月", prefix: "end" },
        ].map(({ label, prefix }) => (
          <div key={prefix}>
            <p className="text-sm font-medium text-gray-600 mb-2">{label}</p>

            <div className="grid grid-cols-[3fr_2fr] gap-2">
              <select
                aria-label={`${label}の年`}
                value={form[`${prefix}Year`]}
                onChange={(e) =>
                  onChange(`${prefix}Year`, Number(e.target.value))
                }
                className={selectClassName}
              >
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}年
                  </option>
                ))}
              </select>

              <select
                aria-label={`${label}の月`}
                value={form[`${prefix}Month`]}
                onChange={(e) =>
                  onChange(`${prefix}Month`, Number(e.target.value))
                }
                className={selectClassName}
              >
                {months.map((month) => (
                  <option key={month} value={month}>
                    {month}月
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>

      {/* バリデーションエラー */}
      {Object.entries(errors).map(([key, messages]) => (
        <p key={key} className="text-sm text-red-600">
          {messages[0]}
        </p>
      ))}

      <div className="flex justify-center">
        <Button
          type="submit"
          disabled={isLoading}
          className="px-10 py-2.5 text-sm"
        >
          {isLoading ? "シミュレーション中..." : "シミュレーションする"}
        </Button>
      </div>
    </form>
  );
}
