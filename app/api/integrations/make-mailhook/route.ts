import "server-only";

import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 1_000_000;
const MAX_SUBJECT_LENGTH = 500;
const MAX_TEXT_LENGTH = 250_000;
const MAX_HTML_LENGTH = 500_000;

const ALLOWED_SENDERS = new Map<string, string>([
  ["jobalerts-noreply@linkedin.com", "linkedin"],
  ["jobs-noreply@linkedin.com", "linkedin"],
  ["donotreply@jobalert.indeed.com", "indeed"],
  ["donotreply@match.indeed.com", "indeed"],
  ["naukrialerts@naukri.com", "naukri"],
  ["info@naukri.com", "naukri"],
  ["team@hi.wellfound.com", "wellfound"],
]);

type MailhookEmail = {
  senderEmail?: unknown;
  senderName?: unknown;
  recipientEmail?: unknown;
  subject?: unknown;
  sentAt?: unknown;
  messageId?: unknown;
  references?: unknown;
  text?: unknown;
  html?: unknown;
};

type MailhookPayload = {
  email?: MailhookEmail;
};

function jsonError(message: string, status: number) {
  return NextResponse.json(
    { ok: false, error: message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}

function hasValidSecret(request: NextRequest, expected: string): boolean {
  const authorization = request.headers.get("authorization") ?? "";
  const match = /^Bearer\\s+(.+)$/i.exec(authorization);
  if (!match) return false;

  const supplied = Buffer.from(match[1], "utf8");
  const configured = Buffer.from(expected, "utf8");

  return (
    supplied.length === configured.length &&
    timingSafeEqual(supplied, configured)
  );
}

function isOptionalString(value: unknown, maxLength: number): value is string | undefined {
  return value === undefined || (typeof value === "string" && value.length <= maxLength);
}

export async function POST(request: NextRequest): Promise<Response> {
  const sharedSecret = process.env.MAKE_MAILHOOK_SHARED_SECRET;

  // Fail closed until the secret is configured in Vercel.
  if (!sharedSecret || sharedSecret.length < 32) {
    return jsonError("Mailhook receiver is not configured.", 503);
  }

  if (!hasValidSecret(request, sharedSecret)) {
    return jsonError("Unauthorized.", 401);
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError("Content-Type must be application/json.", 415);
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonError("Payload is too large.", 413);
  }

  let rawBody: ArrayBuffer;
  try {
    rawBody = await request.arrayBuffer();
  } catch {
    return jsonError("Unable to read request body.", 400);
  }

  if (rawBody.byteLength === 0) {
    return jsonError("Request body is required.", 400);
  }
  if (rawBody.byteLength > MAX_BODY_BYTES) {
    return jsonError("Payload is too large.", 413);
  }

  let payload: MailhookPayload;
  try {
    payload = JSON.parse(new TextDecoder().decode(rawBody)) as MailhookPayload;
  } catch {
    return jsonError("Malformed JSON.", 400);
  }

  const email = payload?.email;
  if (!email || typeof email !== "object" || Array.isArray(email)) {
    return jsonError("An email object is required.", 422);
  }

  if (
    typeof email.senderEmail !== "string" ||
    typeof email.subject !== "string" ||
    email.subject.trim().length === 0 ||
    email.subject.length > MAX_SUBJECT_LENGTH
  ) {
    return jsonError("senderEmail and subject are required.", 422);
  }

  if (
    !isOptionalString(email.senderName, 300) ||
    !isOptionalString(email.recipientEmail, 500) ||
    !isOptionalString(email.sentAt, 100) ||
    !isOptionalString(email.messageId, 1_000) ||
    !isOptionalString(email.references, 4_000) ||
    !isOptionalString(email.text, MAX_TEXT_LENGTH) ||
    !isOptionalString(email.html, MAX_HTML_LENGTH)
  ) {
    return jsonError("One or more email fields are invalid or too long.", 422);
  }

  const senderEmail = email.senderEmail.trim().toLowerCase();
  const platform = ALLOWED_SENDERS.get(senderEmail);
  if (!platform) {
    return jsonError("Sender is not on the approved job-alert allowlist.", 403);
  }

  const hasText = typeof email.text === "string" && email.text.trim().length > 0;
  const hasHtml = typeof email.html === "string" && email.html.trim().length > 0;
  if (!hasText && !hasHtml) {
    return jsonError("The email must contain text or HTML content.", 422);
  }

  // Gate 0 is not closed yet. This endpoint intentionally validates the
  // transport only: it does not parse, log, persist, or forward email content.
  return NextResponse.json(
    {
      ok: true,
      accepted: true,
      mode: "transport-test-only",
      stored: false,
      platform,
      senderEmail,
      messageId: typeof email.messageId === "string" ? email.messageId : null,
    },
    {
      status: 202,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}
