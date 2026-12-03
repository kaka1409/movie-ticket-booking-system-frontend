import { z } from "zod";

/**
 * Support-message fields. `name` stays optional — a blank string parses fine
 * and the action drops it from the wire body. Mirrors the backend contract:
 * email must parse, subject/message only have to be non-blank.
 */
export function createContactMessageSchema(translate: (key: string) => string) {
  return z.object({
    name: z.string().trim().optional(),
    email: z
      .string()
      .trim()
      .min(1, translate("contact.form.error_email_required"))
      .email(translate("contact.form.error_email_invalid")),
    subject: z.string().trim().min(1, translate("contact.form.error_subject_required")),
    message: z.string().trim().min(1, translate("contact.form.error_message_required")),
  });
}
