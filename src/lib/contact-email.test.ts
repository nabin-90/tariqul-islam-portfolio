import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildTemplateParams,
  getContactEmailConfig,
  sendContactEmail,
  type ContactEmailConfig,
  type ContactEmailSender,
} from "./contact-email.ts";
import { contactSchema } from "./contact.ts";

/* ------------------------------ env helper ------------------------------ */

const ENV_KEYS = [
  "EMAILJS_SERVICE_ID",
  "EMAILJS_TEMPLATE_ID",
  "EMAILJS_PUBLIC_KEY",
  "EMAILJS_PRIVATE_KEY",
] as const;

function withEnv(values: Partial<Record<string, string | undefined>>, fn: () => void): void {
  const saved = new Map<string, string | undefined>();
  for (const key of ENV_KEYS) {
    saved.set(key, process.env[key]);
    const value = values[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  try {
    fn();
  } finally {
    for (const key of ENV_KEYS) {
      const value = saved.get(key);
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

const FULL_ENV = {
  EMAILJS_SERVICE_ID: "service_test",
  EMAILJS_TEMPLATE_ID: "template_test",
  EMAILJS_PUBLIC_KEY: "public_test",
  EMAILJS_PRIVATE_KEY: "private_test",
};

/* --------------------------- config resolution -------------------------- */

test("getContactEmailConfig: all missing -> null", () => {
  withEnv({}, () => {
    assert.equal(getContactEmailConfig(), null);
  });
});

test("getContactEmailConfig: any one missing -> null", () => {
  for (const omit of ENV_KEYS) {
    withEnv({ ...FULL_ENV, [omit]: undefined }, () => {
      assert.equal(getContactEmailConfig(), null, `expected null when ${omit} is missing`);
    });
  }
});

test("getContactEmailConfig: blank/whitespace treated as missing", () => {
  withEnv({ ...FULL_ENV, EMAILJS_PRIVATE_KEY: "   " }, () => {
    assert.equal(getContactEmailConfig(), null);
  });
});

test("getContactEmailConfig: all set -> trimmed config", () => {
  withEnv(
    {
      EMAILJS_SERVICE_ID: "  service_test ",
      EMAILJS_TEMPLATE_ID: "template_test",
      EMAILJS_PUBLIC_KEY: "public_test",
      EMAILJS_PRIVATE_KEY: "private_test",
    },
    () => {
      assert.deepEqual(getContactEmailConfig(), {
        serviceId: "service_test",
        templateId: "template_test",
        publicKey: "public_test",
        privateKey: "private_test",
      });
    },
  );
});

/* --------------------------- template params ---------------------------- */

const INPUT = {
  name: "Jane Visitor",
  email: "jane@example.com",
  subject: "Hello",
  message: "Line one.\nLine two.",
  website: "",
};

test("buildTemplateParams: maps sanitized fields, email only as reply_to", () => {
  const params = buildTemplateParams({ ...INPUT, name: "Jane\r\nBcc: x@y.z", subject: "Hi\r\nInjected: 1" });
  assert.equal(params.from_name, "Jane Bcc: x@y.z");
  assert.equal(params.subject, "Hi Injected: 1");
  assert.equal(params.reply_to, "jane@example.com");
  assert.equal(params.message, "Line one.\nLine two.");
});

test("buildTemplateParams: visitor cannot control recipient/sender", () => {
  const params = buildTemplateParams(INPUT);
  assert.deepEqual(Object.keys(params).sort(), ["from_name", "message", "reply_to", "subject"]);
  for (const key of ["to_email", "to_name", "recipient", "from_email", "sender"]) {
    assert.equal(key in params, false, `unexpected recipient-control param: ${key}`);
  }
});

/* ------------------------------- sending -------------------------------- */

const CONFIG: ContactEmailConfig = {
  serviceId: "service_test",
  templateId: "template_test",
  publicKey: "public_test",
  privateKey: "private_test",
};

test("sendContactEmail: resolves when sender confirms delivery", async () => {
  let seenConfig: ContactEmailConfig | undefined;
  let seenParams: Record<string, string> | undefined;
  const sender: ContactEmailSender = async (config, params) => {
    seenConfig = config;
    seenParams = params;
    return { status: 200, text: "OK" };
  };
  await sendContactEmail(INPUT, CONFIG, sender);
  assert.deepEqual(seenConfig, CONFIG);
  assert.equal(seenParams?.reply_to, "jane@example.com");
  assert.equal(seenParams?.from_name, "Jane Visitor");
});

test("sendContactEmail: propagates provider failure (route maps to 502)", async () => {
  const sender: ContactEmailSender = async () => {
    throw new Error("provider internal detail");
  };
  await assert.rejects(() => sendContactEmail(INPUT, CONFIG, sender));
});

/* --------------------------- schema (via route) ------------------------- */

test("contactSchema: valid submission passes", () => {
  assert.equal(contactSchema.safeParse(INPUT).success, true);
});

test("contactSchema: invalid email rejected", () => {
  assert.equal(contactSchema.safeParse({ ...INPUT, email: "not-an-email" }).success, false);
});

test("contactSchema: filled honeypot rejected", () => {
  assert.equal(contactSchema.safeParse({ ...INPUT, website: "http://spam.example" }).success, false);
});

test("contactSchema: CR/LF in email rejected (no header injection)", () => {
  assert.equal(
    contactSchema.safeParse({ ...INPUT, email: "jane@example.com\r\nBcc: x@y.z" }).success,
    false,
  );
});
