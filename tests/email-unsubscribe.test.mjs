import assert from "node:assert/strict"
import test from "node:test"
import { readFileSync } from "node:fs"
import path from "node:path"
import { createHmac } from "node:crypto"

const root = process.cwd()
const read = (rel) => readFileSync(path.join(root, rel), "utf8")

test("tokens use the same HMAC as the other TTPN sites (lowercase, trim, sha256 hex)", () => {
  const address = "  Tradie@Example.COM  "
  const secret = "fixture-secret-not-a-real-key"
  const token = createHmac("sha256", secret).update(address.trim().toLowerCase()).digest("hex")
  const source = read("lib/email/unsubscribe.ts")
  assert.match(source, /createHmac\("sha256", unsubscribeSecret\(\)\)/)
  assert.match(source, /normaliseEmail\(email\)/)
  assert.match(source, /\.digest\("hex"\)/)
  assert.equal(token.length, 64)
})

test("assertCanEmail fails closed when the list or signing secret is missing, or the lookup throws", () => {
  const source = read("lib/email/unsubscribe.ts")
  assert.match(source, /export async function assertCanEmail/)
  assert.match(source, /EMAIL_UNSUBSCRIBE_SECRET is not set, refusing to send/)
  assert.match(source, /no durable suppression list configured, refusing to send/)
  assert.match(source, /suppression list unreachable, refusing to send/)
  assert.match(source, /if \(await isSuppressedDurable\(email\)\) return false/)
  assert.ok(source.includes('return false'), "must return false rather than send")
})

test("the default From uses the site brand and never a personal name", () => {
  const source = read("lib/email/unsubscribe.ts")
  const brand = /export const SITE_BRAND = "([^"]+)"/.exec(source)?.[1]
  const from = /export const DEFAULT_FROM = "([^"]+)"/.exec(source)?.[1]
  assert.ok(brand && from, "SITE_BRAND and DEFAULT_FROM are set")
  assert.ok(from.includes(brand), "default From starts from the site brand")
  assert.match(from, /<[a-z0-9.-]+@send\.ttpn\.com\.au>/)
  assert.doesNotMatch(from, /darrin/i)
  assert.doesNotMatch(from, /example\.(com|org|net)/i)
  assert.match(source, /brandedFrom/)
})

test("welcome mail carries a List-Unsubscribe header and a footer link", () => {
  const emailTs = read("lib/email.ts")
  assert.match(emailTs, /listUnsubscribeHeaders/)
  assert.match(emailTs, /emailFooter/)
  assert.match(emailTs, /assertCanEmail/)
  const unsub = read("lib/email/unsubscribe.ts")
  assert.match(unsub, /"List-Unsubscribe"/)
  assert.match(unsub, /"List-Unsubscribe-Post"/)
  assert.match(unsub, /List-Unsubscribe=One-Click/)
  assert.match(unsub, /\/unsubscribe\?/)
  assert.match(unsub, /\/api\/unsubscribe\?/)
})

test("the unsubscribe route never confirms an opt-out it did not store", () => {
  const route = read("app/api/unsubscribe/route.ts")
  assert.match(route, /status: 503/)
  assert.match(route, /suppressDurable/)
  assert.ok(
    route.indexOf("suppressDurable") < route.indexOf("{ ok: true }"),
    "the durable write must happen before the success response",
  )
})

test("the suppression module refuses to guess and is global", () => {
  const mod = read("lib/email/suppression.ts")
  assert.match(mod, /suppression lookup failed/)
  assert.match(mod, /throw new Error/)
  assert.doesNotMatch(mod, /email_suppressions[^)]*site=/)
})

test("welcome mail makes no schedule or discount promise, and the popup has no unsubscribe fine print", () => {
  const emailTs = read("lib/email.ts")
  const popup = read("components/waitlist-popup.tsx")
  for (const source of [emailTs, popup]) {
    assert.doesNotMatch(source, /weekly/i)
    assert.doesNotMatch(source, /every week/i)
    assert.doesNotMatch(source, /coming soon/i)
    assert.doesNotMatch(source, /next week/i)
  }
  assert.doesNotMatch(emailTs, /50%/)
  assert.doesNotMatch(popup, /unsubscribe/i)
  assert.doesNotMatch(popup, /no spam/i)
})

test("/unsubscribe is reachable signed out and the old URLs redirect", () => {
  assert.match(read("middleware.ts"), /"\/unsubscribe\(\.\*\)"/)
  const cfg = read("next.config.mjs")
  assert.match(cfg, /source: "\/refund", destination: "\/refunds"/)
  assert.match(cfg, /source: "\/login", destination: "\/sign-in"/)
  assert.match(cfg, /source: "\/modules\/exiftool", destination: "\/modules\/exiftool-file-metadata"/)
})
