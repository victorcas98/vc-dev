import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must contain at least 3 characters"),

  email: z.email("Invalid email address"),

  message: z
    .string()
    .trim()
    .min(20, "Message must contain at least 20 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;