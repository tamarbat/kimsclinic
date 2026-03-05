import { z } from "zod";

export const bookingSchema = z
  .object({
    slotStartLocal: z.string().min(1, "Select a time."),
    fullName: z.string().min(2, "Full name is required."),
    confirmationMethod: z.enum(["sms", "email"]),
    phone: z
      .string()
      .regex(/^[0-9+()\-\s]{7,}$/i, "Enter a valid phone number.")
      .optional(),
    email: z.string().email("Enter a valid email.").optional(),
    honeypot: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.confirmationMethod === "sms" && !data.phone) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Phone number is required for SMS confirmations.",
        path: ["phone"],
      });
    }
    if (data.confirmationMethod === "email" && !data.email) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Email is required for email confirmations.",
        path: ["email"],
      });
    }
  });

export type BookingInput = z.infer<typeof bookingSchema>;
