import { appConfig } from "@/config/app.config";

export const AUTH_COOKIE_NAME = appConfig.authCookieName;
export const AUTH_LOGIN_PATH = "/login";
export const AUTH_AFTER_LOGIN_PATH = "/dashboard";
export const PROTECTED_ROUTES = ["/dashboard", "/patients", "/appointments", "/billing", "/settings"];
