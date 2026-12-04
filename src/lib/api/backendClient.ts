const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, "") || "";

export function isExpressBackendConfigured(): boolean {
  return Boolean(BACKEND_URL);
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("ecocycle_jwt");
}

export function setAuthToken(token: string | null, refreshToken?: string | null): void {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem("ecocycle_jwt", token);
  else localStorage.removeItem("ecocycle_jwt");

  if (refreshToken !== undefined) {
    if (refreshToken) localStorage.setItem("ecocycle_refresh_jwt", refreshToken);
    else localStorage.removeItem("ecocycle_refresh_jwt");
  }
}

export async function backendFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (!BACKEND_URL) {
    throw new Error("NEXT_PUBLIC_BACKEND_URL is not configured.");
  }

  const token = getAuthToken();
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(`${BACKEND_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string })?.error || `Request failed (${res.status})`);
  }
  return data as T;
}
