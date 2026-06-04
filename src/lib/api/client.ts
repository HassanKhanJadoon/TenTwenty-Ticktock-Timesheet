import type { EntryErrors } from "@/lib/validation";

/** Error thrown by `apiFetch` for non-2xx responses. */
export class ApiError extends Error {
  status: number;
  /** Field validation errors returned by the API (HTTP 422). */
  fieldErrors?: EntryErrors;

  constructor(status: number, message: string, fieldErrors?: EntryErrors) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

/**
 * Thin fetch wrapper around our internal API routes. Parses JSON, and throws
 * a typed `ApiError` on failure so callers can handle status/field errors.
 */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");
  const body = isJson ? await response.json() : null;

  if (!response.ok) {
    throw new ApiError(
      response.status,
      body?.error ?? "Something went wrong. Please try again.",
      body?.errors,
    );
  }

  return body as T;
}
