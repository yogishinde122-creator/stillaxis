import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(200, "Email is too long"),
  phone: z.string().max(30, "Phone number is too long").optional(),
  companyName: z.string().max(150, "Company name is too long").optional(),
  department: z
    .string()
    .min(1, "Please select a department")
    .max(150, "Department is too long"),
  budget: z.string().max(100, "Budget is too long").optional(),
  message: z
    .string()
    .min(10, "Please share at least 10 characters about your project")
    .max(5000, "Message is too long (maximum 5000 characters)"),
  // Honeypot field for spam bots (should remain empty)
  website: z.string().max(0).optional(),
});

export type EnquiryFormData = z.infer<typeof enquirySchema>;
