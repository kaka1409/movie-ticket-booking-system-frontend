"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Mail, MessageSquare, Tag, User } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { submitContactAction } from "@/features/contact/action";
import { createContactMessageSchema } from "@/features/contact/schema";
import InputField from "@/components/ui/InputField";
import TextareaField from "@/components/ui/TextareaField";
import Button from "@/components/ui/Button";
import ErrorAlert from "@/components/ui/ErrorAlert";
import { StaticPageCard } from "@/components/shared/StaticPage";

/**
 * Support-message form for `/contact`: name (optional) + email + subject +
 * message → `submitContactAction`. One body serves both device trees — `StaticPage`
 * is already a single responsive column, so no skin split is needed.
 * Field errors stay hidden until the first submit (`touched && !isValid`).
 */
export default function ContactForm() {
  const { translate } = useLocale();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [isSent, setIsSent] = useState(false);

  const schema = useMemo(() => createContactMessageSchema(translate), [translate]);
  const validation = schema.safeParse({ name, email, subject, message });
  const isValid = validation.success;
  const fieldErrors: Record<string, string[] | undefined> = validation.success
    ? {}
    : validation.error.flatten().fieldErrors;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched(true);
    setServerError("");
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      const result = await submitContactAction(
        { success: false, error: "" },
        {
          name,
          email,
          subject,
          message,
        },
      );
      if (result.success) {
        setIsSent(true);
      } else {
        setServerError(result.error || translate("contact.form.error_generic"));
      }
    } catch {
      setServerError(translate("contact.form.error_generic"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <StaticPageCard title={translate("contact.form.title")}>
      {isSent ? (
        <div className="animate-fade-in py-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-(--color-gold)/10 text-(--color-gold)">
            <CheckCircle2 size={26} aria-hidden />
          </div>
          <h2 className="mt-4 text-lg font-bold text-(--color-text-primary)">
            {translate("contact.form.success_title")}
          </h2>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-(--color-text-muted)">
            {translate("contact.form.success_desc")}
          </p>
          <div className="mt-6">
            <Button href="/" variant="outline" size="sm" fullWidth={false}>
              {translate("contact.form.back_home")}
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            value={name}
            onChange={setName}
            placeholder={translate("contact.form.name_placeholder")}
            label={translate("contact.form.name_label")}
            icon={User}
            autoComplete="name"
            error={touched ? fieldErrors.name?.[0] : undefined}
          />
          <InputField
            type="email"
            value={email}
            onChange={setEmail}
            placeholder={translate("contact.form.email_placeholder")}
            label={translate("contact.form.email_label")}
            icon={Mail}
            autoComplete="email"
            inputMode="email"
            required
            error={touched ? fieldErrors.email?.[0] : undefined}
          />
          <InputField
            value={subject}
            onChange={setSubject}
            placeholder={translate("contact.form.subject_placeholder")}
            label={translate("contact.form.subject_label")}
            icon={Tag}
            required
            maxLength={200}
            error={touched ? fieldErrors.subject?.[0] : undefined}
          />
          <TextareaField
            value={message}
            onChange={setMessage}
            placeholder={translate("contact.form.message_placeholder")}
            label={translate("contact.form.message_label")}
            icon={MessageSquare}
            rows={5}
            required
            maxLength={5000}
            error={touched ? fieldErrors.message?.[0] : undefined}
          />

          {serverError && <ErrorAlert message={serverError} />}

          <Button type="submit" variant="primary" size="lg" loading={isSubmitting}>
            {translate("contact.form.submit")}
          </Button>
        </form>
      )}
    </StaticPageCard>
  );
}
