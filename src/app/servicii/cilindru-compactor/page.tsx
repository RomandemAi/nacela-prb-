import Link from "next/link"
import { ExternalLinkIcon } from "lucide-react"

import { MachineCard } from "@/components/fleet/machine-card"
import { PageHero } from "@/components/sections/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getMachinesByCategory } from "@/lib/data/machines"
import { getServicePage } from "@/lib/data/site-content"

export const metadata = {
  title: "Închiriere cilindru compactor HAMM HD 10 CVV | Nacela PRB",
}

export default function CompactorPage() {
  const service = getServicePage("cilindru-compactor")
  const machines = getMachinesByCategory("cilindru-compactor")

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
        <div className="premium-container grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <Card className="glass-card">
            <CardContent className="p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Condiții</p>
              <h2 className="mt-2 text-3xl font-semibold text-ivory">Fără operator, fără carburant</h2>
              <p className="muted-industrial-text mt-4 text-sm leading-6">
                Transportul este estimat în sursă la 600-700 Lei tur-retur pentru București. Prețurile rămân orientative și se confirmă prin ofertă.
              </p>
            </CardContent>
          </Card>
          <div className="grid gap-4">
            {machines.map((machine) => (
              <MachineCard key={machine.slug} machine={machine} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
