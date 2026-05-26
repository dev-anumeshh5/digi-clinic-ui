"use client";

import {
  CalendarDays,
  ClipboardPlus,
  Hospital,
  Users,
  UserPlus,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { AppointmentsTable } from "./appointment-table";

const stats = [
  {
    title: "Total Patients",
    value: "1,248",
    icon: Users,
  },
  {
    title: "Appointments Today",
    value: "48",
    icon: CalendarDays,
  },
  {
    title: "Follow-up Patients",
    value: "23",
    icon: ClipboardPlus,
  },
  {
    title: "Manage Clinics",
    value: "5",
    icon: Hospital,
  },
];

const quickActions = [
  {
    title: "Add Patient",
    path: "/patients",
    icon: UserPlus,
  },
  {
    title: "Book Appointment",
    icon: CalendarDays,
  },
  {
    title: "Follow-ups",
    icon: ClipboardPlus,
  },
  {
    title: "Clinics",
    icon: Hospital,
  },
];

const appointments = [
  {
    patient: "Rahul Sharma",
    time: "10:00 AM",
    doctor: "Dr. Mehta",
    status: "Pending",
  },
  {
    patient: "Anjali Patil",
    time: "10:30 AM",
    doctor: "Dr. Mehta",
    status: "Completed",
  },
  {
    patient: "Rohit Verma",
    time: "11:15 AM",
    doctor: "Dr. Kulkarni",
    status: "Waiting",
  },
];

export function DashboardShell() {
  const router = useRouter();
  return (
    <main className="min-h-screen bg-background px-6 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        {/* Stats */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {item.title}
                    </p>

                    <h2 className="mt-3 text-3xl font-semibold text-foreground">
                      {item.value}
                    </h2>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={22} />
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Quick Actions */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Quick Actions
              </h2>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <button
                  key={action.title}
                  onClick={() => {
                    router.push(action.path || "/");
                  }}
                  className="flex flex-col items-center justify-center rounded-xl border border-border bg-background px-4 py-6 text-center transition hover:border-primary hover:bg-primary/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon size={24} />
                  </div>

                  <p className="mt-4 text-sm font-medium text-foreground">
                    {action.title}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Appointments */}
        <section>
          <AppointmentsTable />
        </section>
      </div>
    </main>
  );
}
