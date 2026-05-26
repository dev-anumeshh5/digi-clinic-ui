// src/features/dashboard/components/appointments-table.tsx

"use client";

import { DataTable } from "@/shared/components/table/data-table";
import { Appointment, appointmentColumns } from "./appointment-columns";
import { appointmentsMock } from "@/features/appointments/mock/appointments";

export function AppointmentsTable() {
  return (
    <DataTable<Appointment>
      columns={appointmentColumns}
      data={appointmentsMock}
      searchPlaceholder="Search appointments..."
    />
  );
}
