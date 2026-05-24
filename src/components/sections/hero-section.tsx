import Link from "next/link"
import { ArrowRightIcon, MessageCircleIcon, PhoneCallIcon, ShieldCheckIcon } from "lucide-react"

import { SourceImage } from "@/components/media/source-image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { contactInfo } from "@/lib/data/site-content"
import { getMachineBySlug } from "@/lib/data/machines"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

export function HeroSection() {
  const previewMachine = getMachineBySlug("oil-steel-2112-smart-21m")
  const whatsappHref = buildWhatsAppUrl(
    "Bună ziua, doresc o ofertă pentru închiriere nacelă. Disponibilitatea se confirmă telefonic."
  )

  return (
    <section className="hero-gradient industrial-grid relative overflow-hidden border-b premium-border">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px romanian-accent-line opacity-70" />
      <div className="premium-container grid min-h-[calc(100svh-4rem)] content-center gap-8 py-10 sm:min-h-[680px] lg:grid-cols-[0.95fr_0.78fr] lg:gap-12">
        <div className="max-w-3xl">
          <Badge variant="outline" className="mb-5 border-signal-yellow/30 bg-signal-yellow/10 text-signal-yellow">
            <ShieldCheckIcon className="size-3.5" />
            București & Ilfov
          </Badge>
          <h1 className="max-w-full text-balance text-[2.15rem] font-semibold leading-[1.04] text-ivory sm:text-6xl">
            Închiriază nacela potrivită pentru lucrarea ta.
          </h1>
          <p className="muted-industrial-text mt-5 max-w-2xl text-base leading-7 sm:text-lg">
            PRB pe autoșasiu, nacele foarfecă și nacele cu braț articulat pentru lucrări la înălțime, cu selecție clară și ofertă confirmată telefonic.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 shadow-lg shadow-signal-yellow/10">
              <Link href="/oferta">
                Cere ofertă
                <ArrowRightIcon />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 border-white/15 bg-white/5">
              <Link href="/flota">Vezi flota</Link>
            </Button>
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button asChild variant="ghost" className="justify-start px-0 text-warm-concrete hover:bg-transparent hover:text-ivory">
              <a href={whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircleIcon />
                WhatsApp
              </a>
            </Button>
            <Button asChild variant="ghost" className="justify-start px-0 text-warm-concrete hover:bg-transparent hover:text-ivory">
              <a href={`tel:${contactInfo.phone}`} aria-label={`Sună la ${contactInfo.phoneDisplay}`}>
                <PhoneCallIcon />
                {contactInfo.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>

        <div className="glass-card relative overflow-hidden rounded-lg p-3">
          <div className="romanian-accent-line absolute inset-x-0 top-0 h-0.5 opacity-60" />
          <SourceImage
            src={previewMachine?.image ?? null}
            alt={previewMachine?.imageAlt ?? "Nacelă PRB pe autoșasiu"}
            className="h-64 rounded-md sm:h-80"
            priority
          />
          <div className="grid gap-4 p-2 pt-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-warm-concrete">
                Utilaj sursă
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-ivory">
                {previewMachine?.name ?? "Nacelă PRB pe autoșasiu"}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {previewMachine?.specs.slice(0, 2).map((spec) => (
                <div key={spec.label} className="rounded-md border premium-border bg-white/[0.04] p-3">
                  <p className="text-xs uppercase tracking-[0.12em] text-warm-concrete">{spec.label}</p>
                  <p className="spec-number mt-1 text-xl">{spec.value}</p>
                </div>
              ))}
            </div>
            <p className="muted-industrial-text text-xs leading-5">
              Disponibilitatea se confirmă telefonic. Nu afișăm stoc live sau preț final automat.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
