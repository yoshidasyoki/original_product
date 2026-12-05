import { Plus } from "lucide-react";
import Button from "../../../../../components/Button";

export default function MonthSelector({
  year,
  month,
  onYearChange,
  onMonthChange,
  onReset,
}) {
  const currentYear = new Date().getFullYear();

  const years = Array.from({ length: 11 }, (_, index) => currentYear - index);

  const months = Array.from({ length: 12 }, (_, index) => index + 1);

  const selectClassName = `
    border border-gray-300 rounded-md
    px-2 sm:px-3 py-1.5 bg-white cursor-pointer
    text-sm sm:text-base
  `;

  return (
    <section
      className="
        flex flex-col md:flex-row
        items-center md:justify-between
        gap-5 md:gap-4 mb-8
      "
    >
      {/* 1ヶ月間の収支 */}
      <h2 className="text-lg font-semibold whitespace-nowrap">1ヶ月間の収支</h2>

      {/* 年月選択 */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2">
        <select
          value={year}
          onChange={(e) => onYearChange(Number(e.target.value))}
          className={selectClassName}
          aria-label="年"
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        <span className="text-sm sm:text-base">年</span>

        <select
          value={month}
          onChange={(e) => onMonthChange(Number(e.target.value))}
          className={selectClassName}
          aria-label="月"
        >
          {months.map((month) => (
            <option key={month} value={month}>
              {month}
            </option>
          ))}
        </select>

        <span className="text-sm sm:text-base">月</span>

        <button
          type="button"
          onClick={onReset}
          className="
            bg-gray-200 hover:bg-gray-300
            rounded-md px-3 sm:px-4 py-1.5
            cursor-pointer ml-1 sm:ml-2
            text-sm sm:text-base whitespace-nowrap
          "
        >
          今月
        </button>
      </div>

      {/* 登録ボタン */}
      <Button
        to="/household/transactions/create"
        className="px-5 py-2 whitespace-nowrap"
      >
        <Plus size={18} />
        登録する
      </Button>
    </section>
  );
}
