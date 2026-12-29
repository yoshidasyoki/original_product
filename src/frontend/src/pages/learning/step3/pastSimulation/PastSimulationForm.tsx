import type { SubmitEvent } from "react";
import type {
  InvestmentProduct,
  PastSimulationForm as PastSimulationFormType,
} from "../../../../types/investment";
import Button from "../../../../components/Button";

import SimulationSelect from "./SimulationSelect";
import { monthBounds, productLabel, productPeriod } from "./investmentProduct";

const months: number[] = [];
for (let month = 1; month <= 12; month++) {
  months.push(month);
}

const periods: {
  label: string;
  prefix: "start" | "end";
}[] = [
  { label: "積立開始年月", prefix: "start" },
  { label: "積立終了年月", prefix: "end" },
];

function formatYearMonth(date: string) {
  const [year, month] = date.split("-");
  return `${year}年${Number(month)}月`;
}

type PastSimulationFormProps = {
  products: InvestmentProduct[];
  product: InvestmentProduct;
  form: PastSimulationFormType;
  isLoading: boolean;
  errors: Record<string, string[]>;
  onProductChange: (product: InvestmentProduct) => void;
  onChange: (name: keyof PastSimulationFormType, value: number) => void;
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
};

export default function PastSimulationForm({
  products,
  product,
  form,
  isLoading,
  errors,
  onProductChange,
  onChange,
  onSubmit,
}: PastSimulationFormProps) {
  const period = productPeriod(product);
  const years = Array.from(
    { length: period.endYear - period.startYear + 1 },
    (_, index) => period.startYear + index,
  );

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-2xl mx-auto space-y-6 p-4 sm:p-6"
    >
      <div>
        <label htmlFor="investmentProduct" className="block text-sm font-medium text-gray-600 mb-2">
          投資ファンド
        </label>
        <SimulationSelect
          id="investmentProduct"
          value={product.id}
          disabled={isLoading}
          onChange={(e) => {
            const selected = products.find((item) => item.id === Number(e.target.value));
            if (selected) onProductChange(selected);
          }}
        >
          {products.map((item) => (
            <option key={item.id} value={item.id}>
              {productLabel(item.name)}
            </option>
          ))}
        </SimulationSelect>
        <p className="mt-2 text-xs text-gray-600">
          シミュレーション可能期間：{formatYearMonth(product.startDate)}〜{formatYearMonth(product.endDate)}
        </p>
      </div>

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
        {periods.map(({ label, prefix }) => {
          const { min, max } = monthBounds(period, form[`${prefix}Year`]);
          const availableMonths = months.filter((month) => month >= min && month <= max);
          return (
            <div key={prefix}>
              <p className="text-sm font-medium text-gray-600 mb-2">{label}</p>

              <div className="grid grid-cols-[3fr_2fr] gap-2">
                <label className="sr-only" htmlFor={`${prefix}Year`}>
                  {label}（年）
                </label>
                <SimulationSelect
                  id={`${prefix}Year`}
                  value={form[`${prefix}Year`]}
                  onChange={(e) =>
                    onChange(`${prefix}Year`, Number(e.target.value))
                  }
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}年
                    </option>
                  ))}
                </SimulationSelect>

                <label className="sr-only" htmlFor={`${prefix}Month`}>
                  {label}（月）
                </label>
                <SimulationSelect
                  id={`${prefix}Month`}
                  value={form[`${prefix}Month`]}
                  onChange={(e) =>
                    onChange(`${prefix}Month`, Number(e.target.value))
                  }
                >
                  {availableMonths.map((month) => (
                    <option key={month} value={month}>
                      {month}月
                    </option>
                  ))}
                </SimulationSelect>
              </div>
            </div>
          );
        })}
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
