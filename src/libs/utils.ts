/**
 * The only server text safe to show a user is a 4xx message — a 5xx or a
 * transport failure (`status` 0/undefined) can carry internals (stack
 * fragments, driver errors), so those collapse to the generic description.
 */
export function toUserFacingError(
  error: { status?: number; message?: string } | null | undefined,
  translate: (key: string) => string,
): string {
  const isClientError = error?.status !== undefined && error.status >= 400 && error.status < 500;
  return isClientError && error?.message ? error.message : translate("error.description");
}

/** BCP-47 tag for `Intl`/`toLocale*` calls — the UI locale is `en` | `vn`. */
export function toLocaleTag(locale: "en" | "vn"): string {
  return locale === "vn" ? "vi-VN" : "en-US";
}

/**
 * Locale-formatted amount with the ₫ suffix (`120,000₫` in EN, `120.000₫`
 * in VN). The suffix stays ₫ in both locales — the amount is always VND.
 */
export function formatVND(amount: number, locale: "en" | "vn"): string {
  return `${amount.toLocaleString(toLocaleTag(locale))}₫`;
}

/** Room names carry a Vietnamese column; English stays the canonical fallback. */
export function getRoomDisplayName(
  room: { name: string; nameVi?: string | null },
  locale: "en" | "vn",
): string {
  return locale === "vn" && room.nameVi ? room.nameVi : room.name;
}
