import { z } from "zod";

export const appointmentCreateSchema = z.object({
  fullName: z.string().min(2).max(80),
  phone: z.string().min(6).max(30),
  email: z.string().email().optional().or(z.literal("")),
  service: z.string().min(2).max(60),
  preferredDate: z.string().max(40).optional().or(z.literal("")),
  message: z.string().max(500).optional().or(z.literal(""))
});

export type AppointmentCreateInput = z.infer<typeof appointmentCreateSchema>;