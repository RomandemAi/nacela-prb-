import Link from "next/link"
import { ShieldCheckIcon } from "lucide-react"

import { trustClaims } from "@/lib/data/site-content"

export function TrustSection() {
  return (
    <section className="section-padding border-b premium-border bg-graphite/70">
      <div className="premium-container">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Încredere</p>
          <h2 className="mt-2 text-3xl font-semibold text-ivory">Promisiuni preluate din sursa clientului</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {trustClaims.map((item) => (
            <div key={item.title} className="premium-card p-5">
              <ShieldCheckIcon className="size-5 text-availability-green" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-ivory">{item.title}</h3>
              <p className="muted-industrial-text mt-3 text-sm leading-6">{item.description}</p>
              <Link href={item.sourceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-xs font-medium text-signal-yellow">
                Sursă
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
