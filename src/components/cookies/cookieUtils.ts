import {
  CookiePreferences,
  DEFAULT_COOKIE_PREFERENCES,
} from "./cookieTypes";

export const COOKIE_NAME = "cookie_consent";

const ONE_YEAR = 60 * 60 * 24 * 365;

export function getCookiePreferences(): CookiePreferences | null {
  if (typeof document === "undefined") return null;

  const cookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${COOKIE_NAME}=`));

  if (!cookie) return null;

  try {
    return JSON.parse(decodeURIComponent(cookie.split("=")[1]));
  } catch {
    return null;
  }
}

export function saveCookiePreferences(
  preferences: CookiePreferences
): void {
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(
    JSON.stringify(preferences)
  )}; path=/; max-age=${ONE_YEAR}; SameSite=Lax`;
}

export function clearCookiePreferences(): void {
  document.cookie = `${COOKIE_NAME}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
}

export function getDefaultPreferences(): CookiePreferences {
  return DEFAULT_COOKIE_PREFERENCES;
}