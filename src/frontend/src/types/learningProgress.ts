export type LearningStatus = "not_started" | "completed";

// 更新リクエスト用
export type CurriculumProgress = {
  id: number;
  status: LearningStatus;
};

// レスポンス用
export type CurriculumProgressResponse = {
  id: number;
  title: string;
  status: LearningStatus;
};
