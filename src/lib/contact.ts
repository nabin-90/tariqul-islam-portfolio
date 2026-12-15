import { z } from "zod";

export const MAX_CONTACT_BODY_BYTES = 16_000;

export const contactSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string({ error: "Please enter a valid email address." })
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must be 254 characters or fewer."),
  subject: z
    .string({ error: "Please enter a subject." })
    .trim()
    .min(2, "Please enter a subject.")
    .max(120, "Subject must be 120 characters or fewer."),
  message: z
    .string({ error: "Please enter a message." })
    .trim()
    .min(10, "Please enter a message of at least 10 characters.")
    .max(4000, "Message must be 4000 characters or fewer."),
  // Honeypot: legitimate users leave this untouched.
  website: z.string().max(0, "Submission rejected.").optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = "name" | "email" | "subject" | "message";

export type ContactResponse =
  | { ok: true }
  | {
      ok: false;
      error: string;
      fieldErrors?: Partial<Record<ContactField, string>>;
    };
