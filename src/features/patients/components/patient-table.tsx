// src/features/patients/components/patient-columns.tsx

"use client";

import { DataTable } from "@/shared/components/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import { patientsMock } from "../mock/patients";

export type Patient = {
  id: string;
  name: string;
  gender: string;
  mobile: string;
  age: number;
};

export const patientColumns: ColumnDef<Patient>[] = [
  {
    accessorKey: "name",
    header: "Patient Name",
  },
  {
    accessorKey: "gender",
    header: "Gender",
  },
  {
    accessorKey: "age",
    header: "Age",
  },
  {
    accessorKey: "mobile",
    header: "Mobile Number",
  },
];

export function PatientsTable() {
  return (
    <DataTable
      columns={patientColumns}
      data={patientsMock}
      searchPlaceholder="Search patients..."
    />
  );
}
