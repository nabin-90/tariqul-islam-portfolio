import { NextResponse } from "next/server";
import {
  contactSchema,
  MAX_CONTACT_BODY_BYTES,
  type ContactField,
  type ContactResponse,
} from "@/lib/contact";
import { checkContactRateLimit, getClientIp } from "@/lib/rate-limit";
import { getContactEmailConfig, sendContactEmail } from "@/lib/contact-email";

export const runtime = "nodejs";

const fieldNames: ContactField[] = ["name", "email", "subject", "message"];

function errorResponse(
  error: string,
  status: number,
  fieldErrors?: Partial<Record<ContactField, string>>,
) {
  const body: ContactResponse = { ok: false, error, ...(fieldErrors && { fieldErrors }) };
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return errorResponse("Unsupported content type.", 415);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (declaredLength > MAX_CONTACT_BODY_BYTES) {
    return errorResponse("Message is too large.", 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return errorResponse("Unable to read the submission.", 400);
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_CONTACT_BODY_BYTES) {
    return errorResponse("Message is too large.", 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return errorResponse("Invalid submission format.", 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    if (parsed.error.issues.some((issue) => issue.path[0] === "website")) {
      return errorResponse("Submission rejected.", 400);
    }

    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (fieldNames.includes(field as ContactField) && !fieldErrors[field as ContactField]) {
        fieldErrors[field as ContactField] = issue.message;
      }
    }

    return errorResponse("Please check the highlighted fields.", 400, fieldErrors);
  }

  // Distributed rate limiting (server-side, per trusted IP). Fails safe.
  const rate = await checkContactRateLimit(getClientIp(request.headers));
  if (rate.kind === "unavailable") {
    return errorResponse(
      "Rate limiting is temporarily unavailable. Please try again later.",
      503,
    );
  }
  if (rate.kind === "limited") {
    const retryAfter = Math.max(1, rate.result.retryAfterSeconds);
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." } satisfies ContactResponse,
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
          "X-RateLimit-Limit": String(rate.result.limit),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(Math.floor(rate.result.reset / 1000)),
        },
      },
    );
  }

  // EmailJS (server-side SDK, Phase 18.3). Recipient and sender are fixed
  // by the EmailJS service/template; the visitor's address is passed only
  // as the reply_to template parameter (see lib/contact-email.ts).
  const emailConfig = getContactEmailConfig();
  if (!emailConfig) {
    // Never report success when email delivery is not configured.
    return errorResponse("The contact form is not configured yet. Please try again later.", 503);
  }

  try {
    await sendContactEmail(parsed.data, emailConfig);
    return NextResponse.json({ ok: true } satisfies ContactResponse);
  } catch {
    // Avoid logging request contents, which may contain personal information.
    return errorResponse("Your message could not be sent. Please try again.", 502);
  }
}
