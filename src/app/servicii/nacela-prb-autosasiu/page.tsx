import Link from "next/link"
import { ExternalLinkIcon } from "lucide-react"

import { MachineCard } from "@/components/fleet/machine-card"
import { SourceImage } from "@/components/media/source-image"
import { PageHero } from "@/components/sections/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getMachinesByCategory } from "@/lib/data/machines"
import { getServicePage, workTypes } from "@/lib/data/site-content"

export const metadata = {
  title: "Închiriere nacelă PRB pe autoșasiu | Nacela PRB",
}

export default function TruckMountedPrbPage() {
  const service = getServicePage("nacela-prb-autosasiu")
  const machines = getMachinesByCategory("nacela-prb-autosasiu")

  if (!service) {
    return null
  }

  return (
    <>
      <PageHero eyebrow="Serviciu" title={service.title} description={service.description}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/oferta">Cere ofertă</Link>
          </Button>
          <Button asChild variant="outline" className="border-white/15 bg-white/5">
            <a href={service.sourceUrl} target="_blank" rel="noreferrer">
              Pagină sursă
              <ExternalLinkIcon />
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="section-padding border-b premium-border">
        <div className="premium-container grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <SourceImage src={service.image} alt={service.imageAlt} className="min-h-[300px]" priority />
          <Card className="glass-card">
            <CardContent className="grid gap-5 p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Utilizare</p>
                <h2 className="mt-2 text-3xl font-semibold text-ivory">Pentru exterior, acces lateral și lucrări urbane</h2>
              </div>
              <p className="muted-industrial-text text-sm leading-6">
                Paginile sursă PRB menționează utilizări precum construcții, domeniul industrial, acces la stâlpi, reparații acoperișuri, montaj reclame, paratrăsnet, toaletare copaci și curățare suprafețe vitrate.
              </p>
              <div className="flex flex-wrap gap-2">
                {service.bullets.map((item) => (
                  <span key={item} className="rounded-md border premium-border bg-white/[0.03] px-3 py-2 text-sm text-muted-foreground">
                    {item}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section-padding">
        <div className="premium-container">
          <div className="mb-6 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Modele PRB</p>
            <h2 className="mt-2 text-3xl font-semibold text-ivory">Specificații și tarife sursă</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {machines.map((machine) => (
              <MachineCard key={machine.slug} machine={machine} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {workTypes.slice(0, 8).map((item) => (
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
