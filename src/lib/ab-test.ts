export type AbVariant = "a" | "b";

const STORAGE_KEY = "moa.ab_variant";

/**
 * Current experiment: B-only (apply first).
 * Debug override still works via `?ab=a` / `?ab=b`.
 */
export function resolveAbVariant(search = ""): AbVariant {
  if (typeof window === "undefined") return "b";

  const forced = new URLSearchParams(search).get("ab")?.toLowerCase();
  if (forced === "a" || forced === "b") {
    window.sessionStorage.setItem(STORAGE_KEY, forced);
    return forced;
  }

  window.sessionStorage.setItem(STORAGE_KEY, "b");
  return "b";
}

export function loadAbVariant(): AbVariant | null {
  if (typeof window === "undefined") return null;
  const saved = window.sessionStorage.getItem(STORAGE_KEY);
  return saved === "a" || saved === "b" ? saved : null;
}
