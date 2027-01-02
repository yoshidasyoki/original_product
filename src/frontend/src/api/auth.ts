import request from "./fetchClient";

export async function login(email: string, password: string): Promise<void> {
  await request("/sanctum/csrf-cookie");

  await request("/api/login", "POST", {
    email,
    password,
  });
}

export async function guestLogin(): Promise<void> {
  await request("/sanctum/csrf-cookie");
  await request("/api/guest-login", "POST");
}

export async function logout(): Promise<void> {
  await request("/api/logout", "POST");
}
