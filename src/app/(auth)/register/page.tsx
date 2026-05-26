import type { Metadata } from "next";
import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata: Metadata = {
  title: "Register",
};

export default function RegisterPage() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 py-10">
      <section className="w-full max-w-md rounded-lg border border-border bg-surface p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          Digi Clinic
        </p>
        <h1 className="mt-4 text-2xl font-semibold text-foreground">sign up</h1>

        <RegisterForm />
      </section>
    </main>
  );
}
