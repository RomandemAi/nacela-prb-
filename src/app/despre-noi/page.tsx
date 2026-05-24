import Link from "next/link"
import { ExternalLinkIcon } from "lucide-react"

import { PageHero } from "@/components/sections/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { contactInfo, serviceAreas, trustClaims, workTypes } from "@/lib/data/site-content"

export const metadata = {
  title: "Despre noi | Nacela PRB",
}

const sourceUrl = "https://inchiriere-prb-nacela.ro/despre-inchirieri-prb-nacela/"

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Despre noi"
        title="Închirieri nacele orientate spre siguranță, seriozitate și profesionalism"
        description="Conținutul acestei pagini este sintetizat din site-ul actual al clientului și păstrează doar afirmațiile sursă."
      >
        <Button asChild variant="outline" className="border-white/15 bg-white/5">
          <a href={sourceUrl} target="_blank" rel="noreferrer">
            Pagină sursă
            <ExternalLinkIcon />
          </a>
        </Button>
      </PageHero>

      <section className="section-padding border-b premium-border">
        <div className="premium-container grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Profil</p>
            <h2 className="mt-2 text-3xl font-semibold text-ivory">Platforme pentru lucrări la înălțime în București și Ilfov</h2>
            <p className="muted-industrial-text mt-4 text-sm leading-6">
              Sursa clientului descrie activitatea prin închirierea de nacele PRB, nacele foarfecă și nacele cu braț telescopic sau articulat, electrice, diesel sau bi-fuel, pentru lucrări în construcții și mediul industrial.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {trustClaims.slice(0, 4).map((claim) => (
              <Card key={claim.title} className="premium-card">
                <CardContent className="p-5">
                  <h3 className="text-lg font-semibold text-ivory">{claim.title}</h3>
                  <p className="muted-industrial-text mt-3 text-sm leading-6">{claim.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="premium-container grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="glass-card">
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-warm-concrete">Zone</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <span key={area} className="rounded-md border premium-border bg-white/[0.03] px-3 py-2 text-sm text-ivory">
                    {area}
                  </span>
                ))}
              </div>
              <p className="muted-industrial-text mt-4 text-sm leading-6">{contactInfo.address}</p>
            </CardContent>
          </Card>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Lucrări menționate în sursă</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {workTypes.map((item) => (
                <span key={item} className="rounded-md border premium-border bg-white/[0.03] px-3 py-2 text-sm text-muted-foreground">
                  {item}
                </span>
              ))}
            </div>
            <Button asChild className="mt-6">
              <Link href="/oferta">Cere ofertă</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
