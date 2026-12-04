import type { Metadata } from "next"
import { Suspense } from "react"
import { UnsubscribeForm } from "@/components/unsubscribe-form"

export const metadata: Metadata = {
  title: "Unsubscribe",
  robots: { index: false, follow: false },
}

export default function UnsubscribePage() {
  return (
    <Suspense fallback={<div className="px-4 py-16 text-sm text-slate-400">Loading</div>}>
      <UnsubscribeForm />
    </Suspense>
  )
}
