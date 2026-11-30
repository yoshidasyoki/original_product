import request from "./fetchClient";

// 学習進捗一覧を取得
export function getLearningProgress() {
  return request("/api/me/learning-progress/curriculums", "GET");
}
