import Link from "next/link"
import { ArrowRightIcon, ExternalLinkIcon } from "lucide-react"

import { SourceImage } from "@/components/media/source-image"
import { PageHero } from "@/components/sections/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { servicePages, workTypes } from "@/lib/data/site-content"

export const metadata = {
  title: "Tipuri de nacele și servicii | Nacela PRB",
}

const sourceUrl = "https://inchiriere-prb-nacela.ro/tipuri-de-nacele/"

export default function LiftTypesPage() {
  return (
    <>
      <PageHero
        eyebrow="Servicii"
        title="Tipuri de utilaje pentru lucrări la înălțime"
        description="Structură calmă pentru serviciile listate pe site-ul clientului: PRB pe autoșasiu, brațe articulate, foarfeci, cilindru compactor și aeroterme profesionale."
      >
        <Button asChild variant="outline" className="border-white/15 bg-white/5">
          <a href={sourceUrl} target="_blank" rel="noreferrer">
            Pagină sursă
            <ExternalLinkIcon />
          </a>
        </Button>
      </PageHero>

      <section className="section-padding border-b premium-border">
        <div className="premium-container grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {servicePages.map((service) => (
            <Card key={service.slug} className="premium-card overflow-hidden">
              <SourceImage src={service.image} alt={service.imageAlt} className="h-44 rounded-none border-x-0 border-t-0" />
              <CardContent className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-warm-concrete">
                  {service.shortTitle}
                </p>
                <h2 className="mt-3 text-xl font-semibold text-ivory">{service.title}</h2>
                <p className="muted-industrial-text mt-3 text-sm leading-6">{service.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.bullets.map((item) => (
                    <span key={item} className="rounded-md border premium-border bg-white/[0.03] px-2 py-1 text-xs text-muted-foreground">
                      {item}
                    </span>
                  ))}
                </div>
                <Link href={service.href} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-signal-yellow">
                  Detalii
                  <ArrowRightIcon className="size-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="premium-container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Aplicații</p>
            <h2 className="mt-2 text-3xl font-semibold text-ivory">Lucrări menționate pe site-ul sursă</h2>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {workTypes.map((item) => (
              <span key={item} className="rounded-md border premium-border bg-white/[0.03] px-3 py-2 text-sm text-muted-foreground">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
