export function cartErrorMessage(error: unknown): string {
  if (error && typeof error === "object") {
    const detail = error as {
      message?: string;
      response?: { data?: { message?: string } };
    };
    return (
      detail.response?.data?.message ||
      detail.message ||
      "Could not update your basket. Please try again."
    );
  }
  return "Could not update your basket. Please try again.";
}
