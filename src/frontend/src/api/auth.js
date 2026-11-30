import request from "./fetchClient";

export async function login(email, password) {
  await request("/sanctum/csrf-cookie");

  return await request("/api/login", "POST", {
    email,
    password,
  });
}

export async function logout() {
  return await request("/api/logout", "POST");
}
