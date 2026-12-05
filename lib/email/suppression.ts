/**
 * The global do-not-email list, over Supabase REST (empire-hq
 * public.email_suppressions). Same approach as AI for SMB.
 *
 * Every function here either answers or throws. Nothing returns "probably not
 * suppressed", because a false negative sends mail to someone who opted out.
 * Callers treat a throw as "do not send" — see assertCanEmail.
 *
 * This module does not create tables. It uses the list already on empire-hq.
 */

export function normaliseEmail(email: string): string {
  return email.trim().toLowerCase()
}

function supabaseUrl(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || ""
}

function serviceKey(): string {
  return process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || ""
}

export function suppressionConfigured(): boolean {
  return Boolean(supabaseUrl() && serviceKey())
}

function headers(extra: Record<string, string> = {}): Record<string, string> {
  return {
    apikey: serviceKey(),
    Authorization: `Bearer ${serviceKey()}`,
    "Content-Type": "application/json",
    ...extra,
  }
}

function endpoint(path: string): string {
  return `${supabaseUrl().replace(/\/$/, "")}/rest/v1/${path}`
}

/** Throws if the list cannot be read. Never guesses. */
export async function isSuppressedDurable(email: string): Promise<boolean> {
  if (!suppressionConfigured()) {
    throw new Error("suppression list is not configured")
  }
  const key = normaliseEmail(email)
  const url = endpoint(
    `email_suppressions?email=eq.${encodeURIComponent(key)}&select=email&limit=1`,
  )
  const res = await fetch(url, { headers: headers(), cache: "no-store" })
  if (!res.ok) {
    throw new Error(`suppression lookup failed: ${res.status}`)
  }
  const rows = (await res.json()) as unknown
  return Array.isArray(rows) && rows.length > 0
}

/** Adds an address to the list. Throws unless the row is stored. */
export async function suppressDurable(email: string, source = "unsubscribe-link"): Promise<void> {
  if (!suppressionConfigured()) {
    throw new Error("suppression list is not configured")
  }
  const res = await fetch(endpoint("email_suppressions"), {
    method: "POST",
    headers: headers({ Prefer: "resolution=merge-duplicates,return=minimal" }),
    body: JSON.stringify([
      { email: normaliseEmail(email), suppressed_at: new Date().toISOString(), source },
    ]),
  })
  if (!res.ok) {
    throw new Error(`suppression write failed: ${res.status}`)
  }
}
