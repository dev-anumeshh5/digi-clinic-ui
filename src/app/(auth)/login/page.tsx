import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 py-10">
      <section className="w-full max-w-md rounded-lg border border-border bg-surface p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          Digi Clinic
        </p>
        <h1 className="mt-4 text-2xl font-semibold text-foreground">sign in</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Access Digi Clinic securely for patient management, appointments, and
          clinical workflows.
        </p>
        <LoginForm />
      </section>
    </main>
  );
}
