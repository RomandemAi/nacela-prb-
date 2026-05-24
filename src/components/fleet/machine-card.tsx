import Link from "next/link"
import { ArrowRightIcon, PhoneCallIcon } from "lucide-react"

import type { Machine } from "@/lib/types"
import { AvailabilityBadge } from "@/components/fleet/availability-badge"
import { MachineSpecs } from "@/components/fleet/machine-specs"
import { SourceImage } from "@/components/media/source-image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { contactInfo } from "@/lib/data/site-content"

export function MachineCard({ machine }: { machine: Machine }) {
  const hasVerifiedPrice = machine.priceLines.length > 0

  return (
    <Card className="premium-card overflow-hidden">
      <div className="romanian-accent-line h-px opacity-45" />
      <SourceImage
        src={machine.image}
        alt={machine.imageAlt}
        className="h-52 rounded-none border-x-0 border-t-0"
        sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
      />
      <CardContent className="grid gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-warm-concrete">
              {machine.categoryLabel}
            </p>
            <h3 className="mt-1 text-xl font-semibold text-ivory">{machine.name}</h3>
          </div>
          <AvailabilityBadge machine={machine} />
        </div>
        <p className="muted-industrial-text text-sm leading-6">{machine.summary}</p>
        <MachineSpecs machine={machine} compact />
        <div className="flex flex-col gap-3 border-t premium-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
              {hasVerifiedPrice ? "Preț sursă" : "Detalii"}
            </p>
            <p className="spec-number mt-1 text-sm text-signal-yellow">
              {hasVerifiedPrice ? "Vezi tarife verificate" : "Detalii la cerere"}
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" className="border-white/15 bg-white/5">
              <Link href={`/flota/${machine.slug}`}>
                Detalii
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button asChild variant="secondary" className="bg-white/[0.06] text-ivory hover:bg-white/[0.1]">
              <a href={`tel:${contactInfo.phone}`} aria-label={`Verifică disponibilitatea pentru ${machine.name}`}>
                <PhoneCallIcon />
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
