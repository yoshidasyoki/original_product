// APIエラーレスポンスの型定義
type ApiErrorResponse = {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
};

// APIエラークラス
export class ApiError extends Error {
  response: ApiErrorResponse;

  constructor(response: ApiErrorResponse) {
    super(response.message);

    this.name = "ApiError";
    this.response = response;
  }
}
