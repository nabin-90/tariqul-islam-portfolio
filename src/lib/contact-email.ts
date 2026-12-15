import emailjs from "@emailjs/nodejs";
import type { ContactInput } from "./contact.ts";

/**
 * Phase 18.3 — server-side email delivery via the official EmailJS Node
 * SDK (@emailjs/nodejs). Replaces the previous Resend fetch integration.
 *
 * - Recipient and sender are fixed by the EmailJS service/template
 *   configured in the dashboard; the visitor can never choose them.
 * - The visitor's email is passed only as the `reply_to` template
 *   parameter. Name/subject are CR/LF-stripped so they cannot inject
 *   headers; the message stays plain text.
 * - Keys are read from server-only environment variables at call time.
 *   Nothing secret is logged or exposed to the client.
 * - The SDK performs a single HTTPS request with no automatic retry
 *   (verified in @emailjs/nodejs 5.x send/sendPost source); no retry
 *   wrapper is added here, and no undocumented options are passed.
 */

/** Server-only env var names (documented in .env.example). */
export const EMAILJS_SERVICE_ID_ENV = "EMAILJS_SERVICE_ID";
export const EMAILJS_TEMPLATE_ID_ENV = "EMAILJS_TEMPLATE_ID";
export const EMAILJS_PUBLIC_KEY_ENV = "EMAILJS_PUBLIC_KEY";
export const EMAILJS_PRIVATE_KEY_ENV = "EMAILJS_PRIVATE_KEY";

export interface ContactEmailConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
  privateKey: string;
}

/**
 * Delivery function seam (mirrors the injectable Redis in rate-limit.ts,
 * so tests can substitute a fake without any network access).
 */
export type ContactEmailSender = (
  config: ContactEmailConfig,
  templateParams: Record<string, string>,
) => Promise<unknown>;

/** Returns the EmailJS config, or null when any variable is missing/blank. */
export function getContactEmailConfig(): ContactEmailConfig | null {
  const serviceId = process.env[EMAILJS_SERVICE_ID_ENV]?.trim();
  const templateId = process.env[EMAILJS_TEMPLATE_ID_ENV]?.trim();
  const publicKey = process.env[EMAILJS_PUBLIC_KEY_ENV]?.trim();
  const privateKey = process.env[EMAILJS_PRIVATE_KEY_ENV]?.trim();
  if (!serviceId || !templateId || !publicKey || !privateKey) return null;
  return { serviceId, templateId, publicKey, privateKey };
}

/**
 * Maps validated input to EmailJS template parameters. The visitor's
 * email appears only as `reply_to`; no recipient/sender fields exist
 * for the visitor to control. Dashboard template should map its
 * Reply-To field to {{reply_to}} and print {{reply_to}} in the body
 * if the address should be visible in the message text.
 */
export function buildTemplateParams(input: ContactInput): Record<string, string> {
  return {
    from_name: input.name.replace(/[\r\n]+/g, " "),
    reply_to: input.email,
    subject: input.subject.replace(/[\r\n]+/g, " "),
    message: input.message,
  };
}

const defaultSender: ContactEmailSender = async (config, templateParams) => {
  const result = await emailjs.send(config.serviceId, config.templateId, templateParams, {
    publicKey: config.publicKey,
    privateKey: config.privateKey,
  });
  // The SDK already rejects on non-200; this keeps the contract explicit
  // and the error generic (callers respond with a safe 502).
  if (result.status !== 200) {
    throw new Error("EmailJS delivery failed");
  }
  return result;
};

/**
 * Sends one contact message. Resolves only when the provider confirms
 * delivery; rejects otherwise (callers map failures to a generic 502
 * without exposing provider details).
 */
export async function sendContactEmail(
  input: ContactInput,
  config: ContactEmailConfig,
  sender: ContactEmailSender = defaultSender,
): Promise<void> {
  await sender(config, buildTemplateParams(input));
}
