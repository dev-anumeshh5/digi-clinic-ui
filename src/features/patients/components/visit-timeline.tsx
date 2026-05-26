"use client";

import {
  Box,
  Step,
  StepContent,
  StepLabel,
  Stepper,
  Typography,
} from "@mui/material";

interface VisitRecord {
  id: string;
  date: string;
  diagnosis: string;
  doctor: string;
  summary: string;
}

interface VisitTimelineProps {
  visits: VisitRecord[];
}

export function VisitTimeline({ visits }: VisitTimelineProps) {
  return (
    <Box className="w-full">
      <Stepper orientation="vertical" nonLinear activeStep={-1}>
        {visits.map((visit) => (
          <Step key={visit.id} expanded active>
            <StepLabel
              optional={
                <Typography variant="caption" className="text-slate-500">
                  {visit.doctor}
                </Typography>
              }
            >
              <Typography className="font-semibold text-primary">
                {visit.date}
              </Typography>
            </StepLabel>
            <StepContent>
              <div className="rounded-lg bg-surface-muted p-4 border border-border/50">
                <Typography
                  variant="subtitle2"
                  className="font-bold text-foreground"
                >
                  Diagnosis: {visit.diagnosis}
                </Typography>
                <Typography variant="body2" className="mt-1 text-slate-600">
                  {visit.summary}
                </Typography>
              </div>
            </StepContent>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
