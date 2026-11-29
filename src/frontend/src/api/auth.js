import request from "./fetchClient";

// ログイン
export async function login(email, password) {
  await request("/sanctum/csrf-cookie");

  return await request("/api/login", "POST", {
    email,
    password,
  });
}

// ログインユーザー情報の取得
export async function getMe() {
  return await request("/api/me");
}

// ログアウト
export async function logout() {
  return await request("/api/logout", "POST");
}
