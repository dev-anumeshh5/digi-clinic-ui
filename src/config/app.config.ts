export const appConfig = {
  name: "Digi Clinic",
  description: "Hospital management frontend",
  apiBaseUrl:
    process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api",
  // apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
  authCookieName: process.env.NEXT_PUBLIC_AUTH_COOKIE_NAME ?? "dc_access_token",
  apiUserType: process.env.NEXT_PUBLIC_API_USER_TYPE ?? "doctor",
  useMockApi: process.env.NEXT_PUBLIC_USE_MOCK_API !== "false",
} as const;
