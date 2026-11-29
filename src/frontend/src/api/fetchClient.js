const baseURL = import.meta.env.VITE_API_URL;

// CSRFトークンの取得
function getCsrfToken() {
  const cookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith("XSRF-TOKEN="));

  return cookie
    ? decodeURIComponent(cookie.slice("XSRF-TOKEN=".length))
    : null;
}

// HTTP通信の共通処理
async function request(path, method = "GET", body = null) {
  const headers = {
    Accept: "application/json",
  };

  // CSRFトークンをヘッダーに設定
  const csrfToken = getCsrfToken();

  if (csrfToken) {
    headers["X-XSRF-TOKEN"] = csrfToken;
  }

  // リクエストの共通設定
  const options = {
    method,
    credentials: "include",
    headers,
  };

  // リクエストボディの設定
  if (body !== null) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${baseURL}${path}`, options);

  const json = response.status === 204
    ? null
    : await response.json();

  if (!response.ok) {
    console.error(json);

    const error = new Error(json?.message ?? "Request failed.");
    error.response = {
      status: response.status,
      ...json,
    };

    throw error;
  }

  return json;
}

export default request;
