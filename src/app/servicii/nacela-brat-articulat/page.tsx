import Link from "next/link"
import { ExternalLinkIcon } from "lucide-react"

import { MachineCard } from "@/components/fleet/machine-card"
import { SourceImage } from "@/components/media/source-image"
import { PageHero } from "@/components/sections/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getMachinesByCategory } from "@/lib/data/machines"
import { getServicePage } from "@/lib/data/site-content"

export const metadata = {
  title: "Închiriere nacelă cu braț articulat | Nacela PRB",
}

export default function ArticulatedBoomPage() {
  const service = getServicePage("nacela-brat-articulat")
  const machines = getMachinesByCategory("nacela-brat-articulat")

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
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Selecție</p>
              <h2 className="mt-2 text-3xl font-semibold text-ivory">Pentru obstacole și acces lateral</h2>
              <p className="muted-industrial-text mt-4 text-sm leading-6">
                Folosim numai modelele listate în sursa clientului. Pentru fiecare model afișăm numele și înălțimea cunoscută; restul datelor rămân la cerere.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section-padding">
        <div className="premium-container">
          <div className="mb-6 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Modele listate</p>
            <h2 className="mt-2 text-3xl font-semibold text-ivory">Brațe articulate și telescopice</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {machines.map((machine) => (
              <MachineCard key={machine.slug} machine={machine} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
