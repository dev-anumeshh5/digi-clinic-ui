import Link from "next/link";
import { Activity, CalendarDays, ShieldCheck, UsersRound } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

const modules = [
  {
    label: "Patient Registry",
    value: "12.4k",
    icon: UsersRound,
  },
  {
    label: "Appointments Today",
    value: "148",
    icon: CalendarDays,
  },
  {
    label: "Clinical Alerts",
    value: "23",
    icon: Activity,
  },
  {
    label: "Compliance Checks",
    value: "99.9%",
    icon: ShieldCheck,
  },
];

export default function Home() {
  return (
    <PageShell>
      <section className="grid min-h-dvh grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Digi Clinic
          </p>
          <h1 className="mt-5 max-w-3xl text-2xl font-semibold leading-tight text-foreground sm:text-2xl">
            ---
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
            A modern healthcare management platform designed for doctors,
            receptionists, and clinics to manage patient workflows efficiently
            with scalable architecture, role-based access, and organized medical
            records.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/login"
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-contrast shadow-sm transition hover:brightness-95"
            >
              Let&apos;s Login
            </Link>
          </div>
        </div>

        <div className="flex items-center bg-surface px-6 py-12 sm:px-10 lg:px-16">
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <article
                  key={module.label}
                  className="rounded-lg border border-border bg-background p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-contrast">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <p className="mt-6 text-3xl font-semibold text-foreground">
                    {module.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-600">
                    {module.label}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
