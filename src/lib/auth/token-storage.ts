import { appConfig } from "@/config/app.config";
import type { AuthUser } from "@/features/auth/auth.types";

const isBrowser = typeof window !== "undefined";
const authUserStorageKey = `${appConfig.authCookieName}_user`;

export function getAccessToken() {
  if (!isBrowser) {
    return null;
  }

  return window.localStorage.getItem(appConfig.authCookieName);
}

export function setAccessToken(token: string) {
  if (!isBrowser) {
    return;
  }

  window.localStorage.setItem(appConfig.authCookieName, token);
  document.cookie = `${appConfig.authCookieName}=${token}; path=/; sameSite=lax`;
}

export function getStoredAuthUser() {
  if (!isBrowser) {
    return null;
  }

  const user = window.localStorage.getItem(authUserStorageKey);

  if (!user) {
    return null;
  }

  try {
    return JSON.parse(user) as AuthUser;
  } catch {
    window.localStorage.removeItem(authUserStorageKey);
    return null;
  }
}

export function setStoredAuthUser(user: AuthUser) {
  if (!isBrowser) {
    return;
  }

  window.localStorage.setItem(authUserStorageKey, JSON.stringify(user));
}

export function clearAuthSession() {
  if (!isBrowser) {
    return;
  }

  window.localStorage.removeItem(appConfig.authCookieName);
  window.localStorage.removeItem(authUserStorageKey);
  document.cookie = `${appConfig.authCookieName}=; path=/; max-age=0; sameSite=lax`;
}
