"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye, FilePenLine } from "lucide-react";

export type Appointment = {
  id: string;
  patient: string;
  doctor: string;
  time: string;
  type: string;
  status: string;
};

export const appointmentColumns: ColumnDef<Appointment>[] = [
  {
    accessorKey: "patient",
    header: "Patient",
  },
  {
    accessorKey: "doctor",
    header: "Doctor",
  },
  {
    accessorKey: "time",
    header: "Time",
  },
  {
    accessorKey: "type",
    header: "Appointment Type",
  },
  {
    accessorKey: "status",
    header: "Status",

    cell: ({ row }) => {
      const status = row.original.status;

      return (
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {status}
        </span>
      );
    },
  },
  {
    id: "actions",
    header: "Actions",

    cell: ({ row }) => {
      const appointment = row.original;

      return (
        <div className="flex items-center gap-2">
          {/* View */}
          <button
            onClick={() => {
              console.log("View appointment", appointment.id);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background transition hover:border-primary hover:bg-primary/5"
          >
            <Eye size={18} className="text-primary" />
          </button>

          {/* Consultation */}
          <button
            onClick={() => {
              console.log("Start consultation", appointment.id);
            }}
            className="flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <FilePenLine size={16} />
            Consult
          </button>
        </div>
      );
    },
  },
];
