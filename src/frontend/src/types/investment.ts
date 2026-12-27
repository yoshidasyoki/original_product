// 画面の入力フォーム
export type PastSimulationForm = {
  monthlyAmount: number;
  startYear: number;
  startMonth: number;
  endYear: number;
  endMonth: number;
};

// 通貨単位の入力値を制限
export type Currency = "JPY" | "USD";

// APIリクエスト
export type PastSimulationRequest = {
  monthlyAmount: number;
  startMonth: string;
  endMonth: string;
  currency: Currency;
};

// シミュレーション条件
export type PastSimulationConditions = {
  contributionMonths: number;
  endMonth: string;
  monthlyAmount: number;
  name: string;
  startMonth: string;
};

// シミュレーション結果の集計
export type PastSimulationSummary = {
  assetValue: number;
  currency: Currency;
  principal: number;
  profit: number;
  returnRate: number;
};

// 月ごとのシミュレーション結果
export type PastSimulationMonthlyResult = {
  month: string;
  principal: number;
  assetValue: number;
};

// シミュレーション結果全体
export type PastSimulationResponse = {
  chart: PastSimulationMonthlyResult[];
  conditions: PastSimulationConditions;
  summary: PastSimulationSummary;
};

// 投資ファンドデータ
export type InvestmentProduct = {
  id: number;
  name: string;
  currency: Currency;
  startDate: string;
  endDate: string;
};
