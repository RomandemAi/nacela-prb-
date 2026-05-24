import Link from "next/link"
import { ExternalLinkIcon } from "lucide-react"

import { PageHero } from "@/components/sections/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { indicativePriceNote, pricingSections } from "@/lib/data/site-content"

export const metadata = {
  title: "Prețuri orientative | Nacela PRB",
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Prețuri"
        title="Tarife orientative, afișate numai din sursa clientului"
        description="Nu calculăm preț final automat. Oferta finală depinde de durată, locație, aplicație și disponibilitate."
      />

      <section className="section-padding border-b premium-border">
        <div className="premium-container grid gap-4 lg:grid-cols-3">
          {pricingSections.map((section) => (
            <Card key={section.title} className="premium-card">
              <CardContent className="grid h-full gap-5 p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">
                    {section.sourceLabel}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-ivory">{section.title}</h2>
                </div>
                <dl className="grid gap-3">
                  {section.lines.map((line) => (
                    <div key={line.label} className="grid gap-1 border-b premium-border pb-3 last:border-b-0 last:pb-0">
                      <dt className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{line.label}</dt>
                      <dd className="spec-number text-signal-yellow">{line.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="grid gap-2">
                  {section.notes.map((note) => (
                    <p key={note} className="muted-industrial-text text-xs leading-5">
                      {note}
                    </p>
                  ))}
                </div>
                <Button asChild variant="ghost" className="w-fit px-0 text-signal-yellow">
                  <a href={section.sourceUrl} target="_blank" rel="noreferrer">
                    Sursă
                    <ExternalLinkIcon />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="premium-container">
          <div className="glass-card rounded-lg p-5 md:p-7">
            <p className="text-sm font-semibold text-ivory">{indicativePriceNote}</p>
            <p className="muted-industrial-text mt-3 text-sm leading-6">
              Pentru modelele PRB detaliate, tarifele specifice fiecărui utilaj sunt afișate și în paginile de flotă. Pentru restul utilajelor, detaliile se cer telefonic sau prin WhatsApp.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/oferta">Cere ofertă</Link>
              </Button>
              <Button asChild variant="outline" className="border-white/15 bg-white/5">
                <Link href="/flota">Vezi flota</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
