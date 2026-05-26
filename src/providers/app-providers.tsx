"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { Provider as ReduxProvider } from "react-redux";
import { restoreSession } from "@/features/auth/auth.slice";
import { createQueryClient } from "@/lib/api/query-client";
import { getAccessToken, getStoredAuthUser } from "@/lib/auth/token-storage";
import { store } from "@/store/store";
import { theme } from "@/theme/theme";

function AuthSessionBootstrap() {
  useEffect(() => {
    store.dispatch(
      restoreSession({
        accessToken: getAccessToken(),
        user: getStoredAuthUser(),
      }),
    );
  }, []);

  return null;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => createQueryClient());

  return (
    <ReduxProvider store={store}>
      <AuthSessionBootstrap />
      <QueryClientProvider client={queryClient}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </QueryClientProvider>
    </ReduxProvider>
  );
}
