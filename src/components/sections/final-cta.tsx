import Link from "next/link"
import { ArrowRightIcon, PhoneCallIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { contactInfo } from "@/lib/data/site-content"

export function FinalCta() {
  return (
    <section className="border-b premium-border bg-carbon py-12">
      <div className="premium-container">
        <div className="relative overflow-hidden rounded-lg border premium-border bg-[linear-gradient(135deg,rgba(244,196,48,0.14),rgba(255,255,255,0.035)_42%,rgba(36,87,167,0.12))] p-5 md:p-7">
          <div className="romanian-accent-line absolute inset-x-0 top-0 h-0.5 opacity-55" />
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-signal-yellow">Următorul pas</p>
          <h2 className="mt-2 text-3xl font-semibold text-ivory">Cere o ofertă confirmată telefonic</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/oferta">
              Ofertă rapidă
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button asChild variant="outline" className="border-white/15 bg-white/5 text-ivory">
            <a href={`tel:${contactInfo.phone}`} aria-label={`Sună la ${contactInfo.phoneDisplay}`}>
              <PhoneCallIcon />
              {contactInfo.phoneDisplay}
            </a>
          </Button>
        </div>
          </div>
        </div>
      </div>
    </section>
  )
}
