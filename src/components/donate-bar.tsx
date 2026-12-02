'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** The banner itself — rendered for the prerendered shell, and by DonateBar once we know we're not on /donate. */
export function DonateBarShell() {
  return (
    <div className="bg-navy px-6 py-9 text-navy-ink">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-5 text-center md:flex-row md:flex-wrap md:justify-between md:text-left">
        <div className="flex flex-1 flex-col gap-1 md:basis-[420px]">
          <span className="font-serif text-[30px] font-semibold leading-tight">Help us share the faith with more families.</span>
          <span className="text-navy-muted">Your support funds our prayers, songs, books and outreach to families in need.</span>
        </div>
        <Link href="/donate" className="rounded-md bg-gold px-7 py-3 font-bold text-[#1f2430] no-underline hover:text-[#1f2430]">Donate</Link>
      </div>
    </div>
  )
}

/** Footer donate banner, hidden on /donate itself — no point asking twice on the same page. */
export function DonateBar() {
  const pathname = usePathname()
  if (pathname === '/donate') return null
  return <DonateBarShell />
}
