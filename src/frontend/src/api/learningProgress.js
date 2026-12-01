import request from "./fetchClient";

// 学習進捗一覧を取得
export function getLearningProgress() {
  return request("/api/me/learning-progress/curriculums", "GET");
}

// 学習進捗を一括更新
export async function updateLearningProgress(curriculums) {
  console.log(curriculums);
  const response = await request("/api/me/learning-progress/curriculums", "PUT", {
    curriculums,
  });

  return response.data;
}

// 指定した学習ステップの学習進捗を取得
export function getLearningProgressById(id) {
  return request(`/api/me/learning-progress/curriculums/${id}`, "GET");
}

// 指定した学習ステップの学習進捗を更新
export function updateLearningProgressById(id, status) {
  return request(
    `/api/me/learning-progress/curriculums/${id}`,
    "PATCH",
    { status }
  );
}
