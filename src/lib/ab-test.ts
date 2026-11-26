export type AbVariant = "a" | "b";

const STORAGE_KEY = "moa.ab_variant";

/** A = landing first, B = apply first (flipped funnel). */
export function resolveAbVariant(search = ""): AbVariant {
  if (typeof window === "undefined") return "a";

  const forced = new URLSearchParams(search).get("ab")?.toLowerCase();
  if (forced === "a" || forced === "b") {
    window.sessionStorage.setItem(STORAGE_KEY, forced);
    return forced;
  }

  const saved = window.sessionStorage.getItem(STORAGE_KEY);
  if (saved === "a" || saved === "b") return saved;

  const assigned: AbVariant = Math.random() < 0.5 ? "a" : "b";
  window.sessionStorage.setItem(STORAGE_KEY, assigned);
  return assigned;
}

export function loadAbVariant(): AbVariant | null {
  if (typeof window === "undefined") return null;
  const saved = window.sessionStorage.getItem(STORAGE_KEY);
  return saved === "a" || saved === "b" ? saved : null;
}
