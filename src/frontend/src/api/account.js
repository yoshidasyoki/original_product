import request from "./fetchClient";

export async function getLoggedInUser() {
  return await request("/api/me");
}

export async function updateAccountInfo(name, email, password)
{
  return await request("/api/me", "PATCH", {
    name,
    email,
    password,
  });
}

export async function updatePassword(
  currentPassword,
  password,
  passwordConfirmation
) {
  return await request("/api/me/password", "PUT", {
    current_password: currentPassword,
    password,
    password_confirmation: passwordConfirmation,
  });
}

export async function deleteAccount(password) {
  return await request("/api/me", "DELETE", {
    password,
  });
}
