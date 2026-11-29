import api from "./axios";

// ログイン
export async function login(email, password) {
  await api.get("/sanctum/csrf-cookie");

  const response = await api.post("/api/login", {
    email,
    password,
  });

  console.log(response.data);
  return response.data;
}

// ログインユーザー情報の取得
export async function getMe() {
  const response = await api.get("/api/me");

  return response.data;
}

// ログアウト
export async function logout() {
  const response = await api.post("/api/logout");

  return response.data;
}
