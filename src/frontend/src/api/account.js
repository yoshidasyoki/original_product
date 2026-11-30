import request from "./fetchClient";

export async function updateAccountInfo(name, email, password)
{
  return await request("/api/me", "PATCH", {
    name,
    email,
    password,
  });
}
