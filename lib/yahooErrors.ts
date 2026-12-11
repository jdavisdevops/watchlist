export function isNotFound(error: unknown): boolean {
  if (typeof error === 'object' && error !== null && (error as { code?: unknown }).code === 404) {
    return true;
  }
  const message = error instanceof Error ? error.message : String(error);
  return /not found|no fundamentals data/i.test(message);
}

export function ignoreNotFound(error: unknown): void {
  if (!isNotFound(error)) {
    throw error;
  }
}
