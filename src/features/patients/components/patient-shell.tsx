"use client";

import { PatientsTable } from "./patient-table";

export const PatientShell = () => {
  return (
    <main className="min-h-screen bg-background px-6 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <PatientsTable />
      </div>
    </main>
  );
};
