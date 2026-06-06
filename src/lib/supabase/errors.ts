type SupabaseError = {
  code?: string;
  message?: string;
};

export function isMissingTableError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const e = error as SupabaseError;
  return (
    e.code === "PGRST205" ||
    (typeof e.message === "string" &&
      e.message.includes("Could not find the table"))
  );
}
