import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { appConfig } from "@/config/app.config";
import { getAccessToken, clearAuthSession } from "@/lib/auth/token-storage";
import type { ApiErrorPayload } from "@/lib/api/api.types";

export const apiClient = axios.create({
  baseURL: appConfig.apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30_000,
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAccessToken();

  config.headers["x-user-type"] = appConfig.apiUserType;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorPayload>) => {
    if (error.response?.status === 401) {
      clearAuthSession();
    }

    return Promise.reject(error);
  },
);
