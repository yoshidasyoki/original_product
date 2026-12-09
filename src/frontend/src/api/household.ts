import request from "./fetchClient";
import type {
  Category,
  Transaction,
  TransactionForm,
  TransactionType,
  TransactionsResponse,
  CategorySummary,
  CategorySummaryResponse,
} from "../types/household";

// 指定した年月の収支一覧・収支合計を取得
export async function getTransactions(
  month: string,
): Promise<TransactionsResponse> {
  const response = await request<Promise<{ data: TransactionsResponse }>>(
    `/api/household/transactions?month=${month}`,
    "GET",
  );

  return response.data;
}

// カテゴリ別の支出を取得
export async function getCategorySummaries(
  month: string,
): Promise<CategorySummary[]> {
  const response = await request<Promise<{ data: CategorySummaryResponse }>>(
    `/api/household/summaries?month=${month}&type=expense`,
    "GET",
  );

  return response.data.categorySummaries;
}

// 収支データを削除
export async function deleteTransaction(id: number): Promise<void> {
  await request(`/api/household/transactions/${id}`, "DELETE");
}

// カテゴリ一覧を取得
export async function getCategories(
  type: TransactionType,
): Promise<Category[]> {
  const response = await request<{
    data: {
      categories: Category[];
      type: TransactionType;
    };
  }>(`/api/household/categories?type=${type}`, "GET");

  return response.data.categories;
}

// 収支データを登録
export async function createTransaction(form: TransactionForm): Promise<void> {
  await request<Promise<{ message: string; data: Transaction }>>(
    "/api/household/transactions",
    "POST",
    form,
  );
}

// 編集対象の収支データを取得
export async function getTransactionById(id: number): Promise<Transaction> {
  const response = await request<Promise<{ data: Transaction }>>(
    `/api/household/transactions/${id}`,
    "GET",
  );

  return response.data;
}

// 収支データを更新
export async function updateTransaction(
  id: number,
  form: TransactionForm,
): Promise<void> {
  await request<Promise<{ message: string; data: Transaction }>>(
    `/api/household/transactions/${id}`,
    "PATCH",
    form,
  );
}
