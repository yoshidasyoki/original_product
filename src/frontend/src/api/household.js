import request from "./fetchClient";

// 指定した年月の収支一覧・収支合計を取得
export async function getTransactions(month) {
  const response = await request(
    `/api/household/transactions?month=${month}`,
    "GET",
  );

  return response.data;
}

// カテゴリ別の支出を取得
export async function getCategorySummaries(month) {
  const response = await request(
    `/api/household/summaries?month=${month}&type=expense`,
    "GET",
  );

  return response.data.categorySummaries;
}

// 収支データを削除
export async function deleteTransaction(id) {
  await request(
    `/api/household/transactions/${id}`,
    "DELETE",
  );
}

// カテゴリ一覧を取得
export async function getCategories(type) {
  const response = await request(
    `/api/household/categories?type=${type}`,
    "GET",
  );

  return response.data.categories;
}

// 収支データを登録
export async function createTransaction(form) {
  const response = await request(
    "/api/household/transactions",
    "POST",
    form,
  );

  return response.data;
}

// 編集対象の収支データを取得
export async function getTransactionById(id) {
  const response = await request(
    `/api/household/transactions/${id}`,
    "GET",
  );

  return response.data;
}

// 収支データを更新
export async function updateTransaction(id, form) {
  const response = await request(
    `/api/household/transactions/${id}`,
    "PATCH",
    form,
  );

  return response.data;
}
