"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Button, Stack, TextField } from "@mui/material";
import { register } from "@/features/auth/services/auth.api";
import Link from "next/link";
import { toast } from "sonner";

export function RegisterForm() {
  const router = useRouter();

  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      router.replace("/login");
      toast.success(data.message || "Registration successful! Please login.");
    },
    onError: (error) => {
      toast.error(error.message || "Registration failed. Please try again.");
    },
  });

  return (
    <form
      className="mt-6"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        registerMutation.mutate({
          doctor_name: String(formData.get("doctor_name") ?? ""),
          password: String(formData.get("password") ?? ""),
          mobile_no: String(formData.get("mobile_number") ?? ""),
          email_id: String(formData.get("email_id") ?? ""),
        });
      }}
    >
      <Stack spacing={2.5}>
        <TextField
          required
          fullWidth
          name="doctor_name"
          type="text"
          label="Doctor Name"
          //   defaultValue={appConfig.useMockApi ? "doctor@digiclinic.com" : ""}
          autoComplete="doctor_name"
        />
        <TextField
          required
          fullWidth
          name="mobile_number"
          type="number"
          label="Mobile Number"
          // defaultValue={appConfig.useMockApi ? "doctor@digiclinic.com" : ""}
          autoComplete="mobile_number"
        />
        <TextField
          required
          fullWidth
          name="email_id"
          type="email"
          label="Email"
          autoComplete="email"
        />
        <TextField
          required
          fullWidth
          name="password"
          type="password"
          label="Password"
          autoComplete="current-password"
        />
        <Button
          type="submit"
          variant="contained"
          disabled={registerMutation.isPending}
          fullWidth
        >
          {registerMutation.isPending ? "Registering..." : "Register"}
        </Button>
        <p className="text-center text-sm text-slate-600">
          Already have an account?
          <Link
            href="/login"
            className="font-semibold text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      </Stack>
    </form>
  );
}
