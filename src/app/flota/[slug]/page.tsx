import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ExternalLinkIcon, MessageCircleIcon } from "lucide-react"

import { AvailabilityBadge } from "@/components/fleet/availability-badge"
import { MachineSpecs } from "@/components/fleet/machine-specs"
import { SourceImage } from "@/components/media/source-image"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { getMachineBySlug, machines } from "@/lib/data/machines"
import { buildQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp"

export function generateStaticParams() {
  return machines.map((machine) => ({ slug: machine.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const machine = getMachineBySlug(slug)

  return {
    title: machine ? `${machine.name} | Nacela PRB` : "Utilaj | Nacela PRB",
  }
}

export default async function MachineDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const machine = getMachineBySlug(slug)

  if (!machine) {
    notFound()
  }

  const whatsappHref = buildWhatsAppUrl(
    buildQuoteMessage({
      machineType: machine.name,
      height: machine.knownHeight ?? "de confirmat",
      duration: "de confirmat",
      location: "de confirmat",
    })
  )

  return (
    <section className="section-padding">
      <div className="premium-container grid gap-8">
        <Button asChild variant="ghost" className="w-fit text-warm-concrete">
          <Link href="/flota">
            <ArrowLeftIcon />
            Înapoi la flotă
          </Link>
        </Button>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <SourceImage
            src={machine.image}
            alt={machine.imageAlt}
            className="min-h-[320px] sm:min-h-[420px]"
            sizes="(min-width: 1024px) 52vw, 100vw"
            priority
          />
          <div className="grid content-start gap-5">
            <AvailabilityBadge machine={machine} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">
                {machine.categoryLabel}
              </p>
              <h1 className="mt-2 text-4xl font-semibold text-ivory">{machine.name}</h1>
              <p className="muted-industrial-text mt-4 text-sm leading-6">{machine.summary}</p>
            </div>
            <MachineSpecs machine={machine} />

            {machine.priceLines.length > 0 ? (
              <div className="glass-card rounded-lg p-4">
                <p className="mb-3 text-sm font-semibold text-ivory">Prețuri verificate din sursă</p>
                <dl className="grid gap-3">
                  {machine.priceLines.map((line) => (
                    <div key={line.label} className="grid grid-cols-[130px_1fr] gap-3 text-sm">
                      <dt className="text-muted-foreground">{line.label}</dt>
                      <dd className="spec-number text-signal-yellow">{line.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {machine.detail.length > 0 ? (
              <div className="grid gap-2">
                <p className="text-sm font-semibold text-ivory">Detalii sursă</p>
                {machine.detail.map((detail) => (
                  <p key={detail} className="muted-industrial-text text-sm leading-6">
                    {detail}
                  </p>
                ))}
              </div>
            ) : null}

            <div className="grid gap-2">
              {machine.priceNotes.map((note) => (
                <p key={note} className="muted-industrial-text text-xs leading-5">
                  {note}
                </p>
              ))}
            </div>

            <Separator className="bg-white/10" />

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircleIcon />
                  Verifică disponibilitatea
                </a>
              </Button>
              <Button asChild variant="outline" className="border-white/15 bg-white/5">
                <Link href="/oferta">Configurează cerere</Link>
              </Button>
              <Button asChild variant="ghost" className="text-warm-concrete">
                <a href={machine.sourceUrl} target="_blank" rel="noreferrer">
                  Sursă
                  <ExternalLinkIcon />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
