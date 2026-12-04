// lib/email.ts - Resend transactional send
//
// Every visitor-facing message goes through assertCanEmail (global
// suppression list + signing secret check, fails closed), carries a signed
// one-click unsubscribe link, and sends From the site brand on
// send.ttpn.com.au. See lib/email/unsubscribe.ts.

import { Resend } from "resend"
import {
  SITE_BRAND,
  assertCanEmail,
  brandedFrom,
  emailFooter,
  escapeHtml,
  listUnsubscribeHeaders,
  siteOrigin,
} from "@/lib/email/unsubscribe"

const apiKey = process.env.RESEND_API_KEY
const REPLY_TO = process.env.RESEND_REPLY_TO?.trim() || undefined
const NOTIFY = process.env.NOTIFY_EMAIL

const resend = apiKey ? new Resend(apiKey) : null

type SendResult = { ok: true } | { ok: false; reason: string }

async function send(options: {
  to: string | string[]
  subject: string
  html: string
  text?: string
  headers?: Record<string, string>
}): Promise<SendResult> {
  if (!resend) {
    console.warn("[email] RESEND_API_KEY not set - skipping send")
    return { ok: false, reason: "resend_not_configured" }
  }
  const { error } = await resend.emails.send({
    from: brandedFrom(),
    to: options.to,
    subject: options.subject,
    html: options.html,
    ...(options.text ? { text: options.text } : {}),
    ...(options.headers ? { headers: options.headers } : {}),
    ...(REPLY_TO ? { replyTo: REPLY_TO } : {}),
  })
  if (error) {
    console.error("[email] send failed", error)
    return { ok: false, reason: error.name ?? "send_error" }
  }
  return { ok: true }
}

export async function sendWelcome(args: { email: string; name?: string }): Promise<SendResult> {
  const allowed = await assertCanEmail(args.email)
  if (!allowed) return { ok: false, reason: "suppressed_or_unconfigured" }

  const origin = siteOrigin()
  const footer = emailFooter(origin, args.email)
  const greeting = args.name ? `Hi ${args.name},` : "Hi there,"
  const body = "Thanks for signing up. You'll be the first to know about new modules, updates, and early-access features."
  const subject = `Welcome to ${SITE_BRAND}`
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 24px;">
      <h2>Welcome to ${escapeHtml(SITE_BRAND)}</h2>
      <p>${escapeHtml(greeting)}</p>
      <p>${escapeHtml(body)}</p>
      ${footer.html}
    </div>
  `
  const text = `${greeting}\n\n${body}${footer.text}`
  return send({
    to: args.email,
    subject,
    html,
    text,
    headers: listUnsubscribeHeaders(origin, args.email),
  })
}

export async function sendAdminNotification(args: {
  kind: "subscribe" | "feedback"
  payload: Record<string, unknown>
}): Promise<SendResult> {
  if (!NOTIFY) return { ok: false, reason: "notify_email_not_set" }
  const subject =
    args.kind === "subscribe"
      ? `[${SITE_BRAND}] New subscriber`
      : `[${SITE_BRAND}] New feedback`
  const rows = Object.entries(args.payload)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px;color:#666;">${escapeHtml(k)}</td><td style="padding:4px 12px;"><code>${escapeHtml(String(v))}</code></td></tr>`,
    )
    .join("")
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px;">
      <h3>${escapeHtml(subject)}</h3>
      <table style="border-collapse:collapse;">${rows}</table>
    </div>
  `
  return send({ to: NOTIFY, subject, html })
}
