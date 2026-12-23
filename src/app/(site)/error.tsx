'use client'

import { ButtonLink, H1 } from '@/components/ui'

/** Shown instead of a 404 when a page's data couldn't be fetched (e.g. a Supabase outage) —
 *  see throwIfFailed() in src/lib/data.ts. A real "not found" still goes through not-found.tsx. */
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 px-6 py-24 text-center">
      <p className="eyebrow m-0">Temporarily unavailable</p>
      <H1>We can&apos;t load this page right now</H1>
      <p className="m-0 text-muted">This isn&apos;t about this page in particular — our server is briefly unreachable. Please try again shortly.</p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-12 items-center gap-2 rounded-md border border-ink px-6 font-semibold text-ink no-underline transition hover:bg-ink hover:text-bg"
        >
          Try again
        </button>
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </div>
    </div>
  )
}
