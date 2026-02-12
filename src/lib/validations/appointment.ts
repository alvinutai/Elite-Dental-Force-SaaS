import { z } from "zod";

export const createAppointmentSchema = z.object({
  patientId: z.string().min(1, "Patient is required"),
  title: z.string().min(1, "Title is required").max(200),
  description: z.string().optional().or(z.literal("")),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;
