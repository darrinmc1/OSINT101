"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"

const SITE_BRAND = "OSINT 101"

export function UnsubscribeForm() {
  const params = useSearchParams()
  const email = params.get("e") ?? ""
  const token = params.get("t") ?? ""
  const [status, setStatus] = useState<"idle" | "working" | "done" | "error">("idle")
  const [message, setMessage] = useState("")

  async function submit() {
    setStatus("working")
    try {
      const res = await fetch("/api/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setStatus("error")
        setMessage(data.error || "That link is not valid.")
        return
      }
      setStatus("done")
      setMessage("You are unsubscribed. We will not email that address.")
    } catch {
      setStatus("error")
      setMessage("We could not record that just now. Please try again.")
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-slate-200">
      <h1 className="text-3xl font-bold tracking-tight text-white">Unsubscribe</h1>
      <p className="mt-3 text-slate-400">
        This stops email from {SITE_BRAND} to {email || "the address on the link"}.
      </p>
      {status === "idle" || status === "working" ? (
        <button
          type="button"
          onClick={submit}
          disabled={status === "working"}
          className="mt-6 rounded-lg bg-indigo-500 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-400 disabled:opacity-60"
        >
          {status === "working" ? "Working..." : "Unsubscribe"}
        </button>
      ) : (
        <p className={`mt-6 text-sm ${status === "error" ? "text-red-400" : "text-emerald-300"}`}>
          {message}
        </p>
      )}
    </div>
  )
}
