import request from "./fetchClient";
import type {
  LearningStatus,
  CurriculumProgress,
  CurriculumProgressResponse,
} from "../types/learningProgress";

// 学習進捗一覧を取得
export async function getLearningProgress(): Promise<
  CurriculumProgressResponse[]
> {
  const response = await request<{ data: CurriculumProgressResponse[] }>(
    "/api/me/learning-progress/curriculums",
    "GET",
  );
  return response.data;
}

// 学習進捗を一括更新
export async function updateLearningProgress(
  curriculums: CurriculumProgress[],
): Promise<CurriculumProgressResponse[]> {
  const response = await request<{
    message: string;
    data: CurriculumProgressResponse[];
  }>("/api/me/learning-progress/curriculums", "PUT", {
    curriculums,
  });

  return response.data;
}

// 指定した学習ステップの学習進捗を取得
export async function getLearningProgressById(
  id: number,
): Promise<CurriculumProgressResponse> {
  const response = await request<{ data: CurriculumProgressResponse }>(
    `/api/me/learning-progress/curriculums/${id}`,
    "GET",
  );

  return response.data;
}

// 指定した学習ステップの学習進捗を更新
export async function updateLearningProgressById(
  id: number,
  status: LearningStatus,
): Promise<CurriculumProgressResponse> {
  const response = await request<{
    message: string;
    data: CurriculumProgressResponse;
  }>(`/api/me/learning-progress/curriculums/${id}`, "PATCH", {
    status,
  });

  console.log(response);
  return response.data;
}
