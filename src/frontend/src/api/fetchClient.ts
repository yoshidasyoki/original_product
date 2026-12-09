import { ApiError } from "./ApiError";

const baseURL = import.meta.env.VITE_API_URL;

// HTTPメソッドの型定義
type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

// CSRFトークンの取得
function getCsrfToken(): string | null {
  const cookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith("XSRF-TOKEN="));

  return cookie ? decodeURIComponent(cookie.slice("XSRF-TOKEN=".length)) : null;
}

// HTTP通信の共通処理
async function request<T = unknown>(
  path: string,
  method: HttpMethod = "GET",
  body: object | null = null,
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  // CSRFトークンをヘッダーに設定
  const csrfToken = getCsrfToken();

  if (csrfToken) {
    headers["X-XSRF-TOKEN"] = csrfToken;
  }

  // リクエストの共通設定
  const options: RequestInit = {
    method,
    credentials: "include",
    headers,
  };

  // リクエストボディの設定
  if (body !== null) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  // HTTPリクエストの実行
  const response = await fetch(`${baseURL}${path}`, options);

  // レスポンスボディの取得
  const json = response.status === 204 ? null : await response.json();

  // エラーレスポンスの処理
  if (!response.ok) {
    throw new ApiError({
      status: response.status,
      message: json?.message ?? "Request failed.",
      errors: json?.errors,
    });
  }

  return json as T;
}

export default request;
