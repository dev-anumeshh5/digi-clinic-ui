import { apiClient } from "@/lib/api/http-client";
import { appConfig } from "@/config/app.config";
import type { ApiResponse } from "@/lib/api/api.types";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "@/features/auth/auth.types";
import { mockLogin } from "@/features/auth/auth.mock";

export async function login(payload: LoginRequest) {
  // if (appConfig.useMockApi) {
  //   return mockLogin(payload);
  // }

  const response = await apiClient.post<ApiResponse<LoginResponse>>(
    "/User/login",
    payload,
  );

  console.log(response.data);
  return response.data;
}

export const register = async (payload: RegisterRequest) => {
  const response = await apiClient.post<ApiResponse<RegisterResponse>>(
    "/Doctor/register",
    payload,
  );

  return response.data;
};
