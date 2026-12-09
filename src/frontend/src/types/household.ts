// ========================================
// 基本データ
// ========================================

export type TransactionType = "income" | "expense";

export type Category = {
  id: number;
  name: string;
  icon: string;
};

export type Transaction = {
  id: number;
  date: string;
  type: TransactionType;
  category: Category;
  memo: string | null;
  amount: number;
};

// ========================================
// フォーム
// ========================================

export type TransactionForm = {
  amount: number;
  categoryId: number | null;
  date: string;
  memo: string;
  type: TransactionType;
};

// ========================================
// 集計データ
// ========================================

export type MonthlyPeriod = {
  year: number;
  month: number;
};

export type MonthlySummary = {
  income: number;
  expense: number;
  balance: number;
};

export type CategorySummary = {
  categoryId: number;
  categoryName: string;
  icon: string;
  totalAmount: number;
  type: TransactionType;
};

// ========================================
// APIレスポンス
// ========================================

export type TransactionsResponse = {
  period: MonthlyPeriod;
  summary: MonthlySummary;
  transactions: Transaction[];
};

export type CategorySummaryResponse = {
  period: MonthlyPeriod;
  summary: MonthlySummary;
  categorySummaries: CategorySummary[];
};
