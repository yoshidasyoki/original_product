import { productLabel } from "./investmentProduct";
import AssetChart from "./AssetChart";
import type {
  PastSimulationResponse,
  PastSimulationForm,
} from "../../../../types/investment";

// 運用結果を通貨単位に変換する関数
function formatMoney(value: number): string {
  const roundedValue = Math.round(value);
  const formattedValue = roundedValue.toLocaleString("ja-JP");
  return formattedValue;
}

export default function SimulationResult({
  result,
  form,
}: {
  result: PastSimulationResponse;
  form: PastSimulationForm;
}) {
  const { summary, chart } = result;
  const { principal, assetValue, profit } = summary;

  const returnRate = principal > 0 ? (profit / principal) * 100 : 0;
  const isProfit = profit >= 0;
  const total = Math.max(principal, assetValue);
  const principalRate =
    total > 0 ? (Math.min(principal, assetValue) / total) * 100 : 0;
  const profitRate = 100 - principalRate;
  const profitColor = isProfit ? "text-emerald-700" : "text-red-600";

  return (
    <div className="max-w-3xl mx-auto pt-8">
      <h3 className="text-lg font-bold">シミュレーション結果：{productLabel(result.conditions.name)}</h3>

      <p className="text-xs text-gray-500 mt-2">
        積立額：{formatMoney(form.monthlyAmount)}円
        <span className="inline-block ml-3">
          積立期間：
          {form.startYear}.{String(form.startMonth).padStart(2, "0")}～
          {form.endYear}.{String(form.endMonth).padStart(2, "0")}
        </span>
      </p>

      <div className="max-w-2xl mx-auto mt-6 p-4 sm:p-6 bg-gray-50 rounded-xl">
        {/* 最終資産額 */}
        <div className="text-center space-y-2 mb-8">
          <p className="text-sm text-gray-500">最終資産額</p>

          <p className="text-3xl font-bold text-emerald-700">
            {formatMoney(assetValue)}
            <span className="text-base ml-1">円</span>
          </p>

          <p className={`text-sm font-medium ${profitColor}`}>
            {isProfit ? "+" : ""}
            {formatMoney(profit)}円 （{isProfit ? "+" : ""}
            {returnRate.toFixed(1)}%）
          </p>
        </div>

        {/* 元本・損益の割合 */}
        <div className="flex h-3 rounded-full overflow-hidden">
          <div className="bg-gray-300" style={{ width: `${principalRate}%` }} />
          <div
            className={isProfit ? "bg-emerald-700" : "bg-red-400"}
            style={{ width: `${profitRate}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mt-3">
          <div>
            <p className="text-xs text-gray-500">
              ● {isProfit ? "積立元本" : "残存資産"}
            </p>
            <p className="font-bold mt-1">
              {formatMoney(isProfit ? principal : assetValue)}円
            </p>
          </div>

          <div className={profitColor}>
            <p className="text-xs">● 運用損益</p>
            <p className="font-bold mt-1">
              {isProfit ? "+" : ""}
              {formatMoney(profit)}円
            </p>
          </div>
        </div>

        {!isProfit && (
          <p className="text-xs text-gray-500 mt-3">
            積立元本：{formatMoney(principal)}円
          </p>
        )}

        <hr className="border-gray-200 my-6" />

        <div className="flex justify-between items-center mb-5">
          <h4 className="text-sm font-bold">資産額の推移</h4>
          <span className="text-xs text-gray-500">単位：万円</span>
        </div>

        <AssetChart data={chart} />
      </div>
    </div>
  );
}
