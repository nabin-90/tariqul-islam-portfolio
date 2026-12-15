"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactCopy, contactDetails } from "@/data/contact";
import { contactSchema, type ContactField, type ContactResponse } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const editableFields: ContactField[] = ["name", "email", "subject", "message"];

const labelClass =
  "block text-xs font-medium uppercase tracking-[0.12em] text-foreground";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-xs text-accent">
      {message}
    </p>
  );
}

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [errorMessage, setErrorMessage] = useState("");

  const inputClass = (field: ContactField) =>
    cn(
      "mt-2 min-w-0 w-full border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted transition-colors duration-200 focus:border-accent",
      fieldErrors[field] ? "border-accent" : "border-line",
    );

  const describedBy = (field: ContactField) =>
    fieldErrors[field] ? `contact-${field}-error` : undefined;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    submittingRef.current = true;
    setStatus("submitting");
    setFieldErrors({});
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
    };

    // Client-side validation (server re-validates independently).
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const localErrors: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (
          typeof field === "string" &&
          editableFields.includes(field as ContactField) &&
          !localErrors[field as ContactField]
        ) {
          localErrors[field as ContactField] = issue.message;
        }
      }
      setFieldErrors(localErrors);
      setErrorMessage("Please check the highlighted fields.");
      setStatus("error");
      submittingRef.current = false;
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result: ContactResponse = await response.json();

      if (response.ok && result.ok) {
        formRef.current?.reset();
        setStatus("success");
      } else {
        const failure: Extract<ContactResponse, { ok: false }> =
          result.ok === false
            ? result
            : {
                ok: false,
                error: "Your message could not be sent. Please try again.",
              };
        setFieldErrors(failure.fieldErrors ?? {});
        setErrorMessage(failure.error);
        setStatus("error");
      }
    } catch {
      setErrorMessage("Unable to send your message right now. Please try again.");
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  }

  return (
    <section id="contact" className="section-anchor section-padding">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading copy={contactCopy} />

          <address className="mt-8 space-y-3 border border-line bg-surface p-6 text-sm not-italic">
            <p className="flex items-center gap-2 text-muted">
              <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
              <span>{contactDetails.location}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
              <a
                href={contactDetails.emailHref}
                className="min-w-0 break-words text-foreground transition-colors hover:text-accent"
              >
                {contactDetails.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
              <a
                href={contactDetails.phoneHref}
                className="text-foreground transition-colors hover:text-accent"
              >
                {contactDetails.phone}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <span aria-hidden="true" className="h-4 w-4 shrink-0 text-center text-[11px] font-semibold uppercase text-accent">
                in
              </span>
              <a
                href={contactDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground transition-colors hover:text-accent"
              >
                {contactDetails.linkedinLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </address>
        </div>

        <form
          ref={formRef}
          noValidate
          onSubmit={handleSubmit}
          onInput={(event) => {
            if (status === "success" || status === "error") setStatus("idle");

            const target = event.target;
            if (
              target instanceof HTMLInputElement ||
              target instanceof HTMLTextAreaElement
            ) {
              const field = target.name as ContactField;
              if (editableFields.includes(field)) {
                setFieldErrors((current) => {
                  if (!current[field]) return current;
                  const next = { ...current };
                  delete next[field];
                  return next;
                });
              }
            }
          }}
          className="border border-line bg-surface p-6 sm:p-8"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={labelClass}>
                Name <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                maxLength={80}
                autoComplete="name"
                placeholder="Your name"
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={describedBy("name")}
                className={inputClass("name")}
              />
              <FieldError id="contact-name-error" message={fieldErrors.name} />
            </div>

            <div>
              <label htmlFor="contact-email" className={labelClass}>
                Email <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                inputMode="email"
                spellCheck={false}
                required
                maxLength={254}
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={describedBy("email")}
                className={inputClass("email")}
              />
              <FieldError id="contact-email-error" message={fieldErrors.email} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="contact-subject" className={labelClass}>
                Subject <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                maxLength={120}
                placeholder="What is this about?"
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={describedBy("subject")}
                className={inputClass("subject")}
              />
              <FieldError id="contact-subject-error" message={fieldErrors.subject} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="contact-message" className={labelClass}>
                Message <span aria-hidden="true" className="text-accent">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                required
                maxLength={4000}
                placeholder="Write your message here"
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={describedBy("message")}
                className={cn(inputClass("message"), "resize-y")}
              />
              <FieldError id="contact-message-error" message={fieldErrors.message} />
            </div>
          </div>

          <div aria-hidden="true" className="sr-only">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-8 inline-flex min-h-11 items-center gap-2 border border-accent bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-on-accent transition-[color,background-color,border-color,transform] duration-200 hover:bg-transparent hover:text-accent active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100"
          >
            {status === "submitting" ? (
              <>
                <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send message
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </>
            )}
          </button>

          {status === "success" && (
            <p
              role="status"
              className="mt-6 border border-line bg-background p-4 text-sm text-foreground"
            >
              Thank you — your message has been sent successfully.
            </p>
          )}

          {status === "error" && (
            <p
              role="alert"
              className="mt-6 border border-accent p-4 text-sm text-accent"
            >
              {errorMessage || "Your message could not be sent. Please try again."}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
