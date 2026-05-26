import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { clearAuthSession, setAccessToken } from "@/lib/auth/token-storage";
import type { AuthUser, LoginResponse } from "@/features/auth/auth.types";

type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
};

const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<LoginResponse>) => {
      state.accessToken = action.payload.data;
      state.isAuthenticated = true;

      setAccessToken(action.payload.data);
    },
    restoreSession: (
      state,
      action: PayloadAction<{
        user: AuthUser | null;
        accessToken: string | null;
      }>,
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.isAuthenticated = Boolean(action.payload.accessToken);
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      clearAuthSession();
    },
  },
});

export const { logout, restoreSession, setCredentials } = authSlice.actions;
export default authSlice.reducer;
