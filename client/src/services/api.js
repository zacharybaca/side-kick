export async function apiFetch(path, options = {}) {
  const { headers = {}, body, ...rest } = options;

  const isFormData = body instanceof FormData;
  const computedHeaders = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...headers,
  };

  const config = {
    credentials: "include",
    headers: computedHeaders,
    ...rest,
  };

  if (body !== undefined) {
    config.body =
      !isFormData && typeof body === "object" ? JSON.stringify(body) : body;
  }

  const response = await fetch(path, config);

  let data = null;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    data = await response.json().catch(() => null);
  }

  if (!response.ok) {
    const err = new Error(
      data?.message || `Request failed (${response.status})`,
    );
    err.status = response.status;
    err.code = data?.code || "API_ERROR";
    err.data = data;
    throw err;
  }

  return data;
}
