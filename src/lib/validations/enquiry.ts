import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  companyName: z.string().optional(),
  department: z.string().min(1, "Please select a department"),
  budget: z.string().optional(),
  message: z
    .string()
    .min(10, "Please share at least 10 characters about your project"),
  // Honeypot field for spam bots (should remain empty)
  website: z.string().max(0).optional(),
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;