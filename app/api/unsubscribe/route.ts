import { NextRequest, NextResponse } from "next/server"
import {
  cleanEmail,
  CONTACT_EMAIL,
  unsubscribeTokenMatches,
} from "@/lib/email/unsubscribe"
import { suppressDurable, suppressionConfigured } from "@/lib/email/suppression"

export const runtime = "nodejs"

async function readEmailAndToken(request: NextRequest): Promise<{
  email: string | null
  token: string
  oneClick: boolean
}> {
  const url = new URL(request.url)
  let email = cleanEmail(url.searchParams.get("e"))
  let token = url.searchParams.get("t") ?? ""
  let oneClick = false

  const contentType = request.headers.get("content-type") || ""
  if (contentType.includes("application/json")) {
    const body = (await request.json().catch(() => null)) as
      | { email?: unknown; token?: unknown }
      | null
    if (body) {
      email = cleanEmail(body.email) ?? email
      if (typeof body.token === "string" && body.token) token = body.token
    }
  } else {
    const raw = await request.text().catch(() => "")
    if (raw.includes("List-Unsubscribe=One-Click")) oneClick = true
  }

  if (url.searchParams.get("e") && url.searchParams.get("t") && request.method === "POST") {
    // A POST to the signed API URL is the RFC 8058 one-click path, even when
    // the body is empty (some mailbox providers omit it).
    oneClick = oneClick || !contentType.includes("application/json")
  }

  return { email, token, oneClick }
}

export async function POST(request: NextRequest) {
  const { email, token, oneClick } = await readEmailAndToken(request)
  if (!email || !unsubscribeTokenMatches(email, token)) {
    return NextResponse.json({ error: "That unsubscribe link is not valid." }, { status: 400 })
  }

  if (suppressionConfigured()) {
    try {
      await suppressDurable(email, oneClick ? "list-unsubscribe-one-click" : "unsubscribe-link")
    } catch (error) {
      console.error(
        "[unsubscribe] could not write to the suppression list:",
        error instanceof Error ? error.message : error,
      )
      return NextResponse.json(
        {
          error: `We could not record that just now. Please try again, or email ${CONTACT_EMAIL} and we will remove you by hand.`,
        },
        { status: 503 },
      )
    }
  } else {
    console.error("[unsubscribe] no durable suppression list configured")
    return NextResponse.json(
      {
        error: `We could not record that just now. Please email ${CONTACT_EMAIL} and we will remove you by hand.`,
      },
      { status: 503 },
    )
  }

  return NextResponse.json({ ok: true })
}
