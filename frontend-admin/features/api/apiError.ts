import axios from "axios";

type ApiErrorBody = {
  message?: unknown;
  errors?: Array<{ message?: unknown }>;
};

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError<ApiErrorBody>(error)) {
    return error instanceof Error ? error.message : fallback;
  }

  const response = error.response;
  const body = response?.data;
  const message = typeof body?.message === "string" ? body.message : undefined;
  const validationMessage = body?.errors?.find((item) => typeof item.message === "string")?.message;

  if (message) return message;
  if (typeof validationMessage === "string") return validationMessage;
  if (response?.status === 401 || response?.status === 403) {
    return "Your admin session may have expired. Sign in again and retry.";
  }
  if (response?.status) return `${fallback} (server returned ${response.status})`;
  return error.message || fallback;
}
