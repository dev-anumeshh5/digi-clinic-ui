"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Button, Stack, TextField } from "@mui/material";
import { appConfig } from "@/config/app.config";
import { useAppDispatch } from "@/hooks/store-hooks";
import { login } from "@/features/auth/services/auth.api";
import { setCredentials } from "@/features/auth/auth.slice";
import { AUTH_AFTER_LOGIN_PATH } from "@/features/auth/services/auth.constants";
import Link from "next/link";

export function LoginForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      dispatch(setCredentials(data));
      router.replace(AUTH_AFTER_LOGIN_PATH);
    },
  });

  return (
    <form
      className="mt-6"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        loginMutation.mutate({
          mobile_no: String(formData.get("mobile_no") ?? ""),
          password: String(formData.get("password") ?? ""),
          fcm_token: "web-fcm-token",
          device_id: "web-device-id",
        });
      }}
    >
      <Stack spacing={2.5}>
        <TextField
          required
          fullWidth
          name="mobile_no"
          type="text"
          label="Mobile Number"
          defaultValue={appConfig.useMockApi ? "7474525211" : ""}
          autoComplete="off"
        />
        <TextField
          required
          fullWidth
          name="password"
          type="password"
          label="Password"
          defaultValue={appConfig.useMockApi ? "doctor123" : ""}
          autoComplete="current-password"
        />
        <p className="text-sm text-primary hover:underline">
          <Link href="/forgot-password">Forgot Password?</Link>
        </p>
        <Button
          type="submit"
          variant="contained"
          disabled={loginMutation.isPending}
          fullWidth
        >
          {loginMutation.isPending ? "Signing in..." : "Sign in"}
        </Button>
        {loginMutation.isError ? (
          <p className="text-sm font-medium text-error">Check Network</p>
        ) : null}
        <p className="text-center text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-primary hover:underline"
          >
            Register
          </Link>
        </p>
      </Stack>
    </form>
  );
}
