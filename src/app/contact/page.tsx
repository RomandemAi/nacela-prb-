import Link from "next/link"
import { MailIcon, MapPinIcon, MessageCircleIcon, PhoneCallIcon } from "lucide-react"

import { PageHero } from "@/components/sections/page-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { contactInfo, serviceAreas } from "@/lib/data/site-content"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

export const metadata = {
  title: "Contact | Nacela PRB",
}

export default function ContactPage() {
  const whatsappHref = buildWhatsAppUrl(
    "Bună ziua, doresc să discut despre închirierea unei nacele. Disponibilitatea se confirmă telefonic."
  )

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Discută direct pentru utilaj, disponibilitate și ofertă"
        description="Telefon, email și adresă preluate din pagina de contact a site-ului actual al clientului."
      />

      <section className="section-padding border-b premium-border">
        <div className="premium-container grid gap-4 md:grid-cols-3">
          <Card className="premium-card">
            <CardContent className="p-5">
              <PhoneCallIcon className="size-5 text-signal-yellow" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-warm-concrete">Telefon</p>
              <a className="mt-2 block text-xl font-semibold text-ivory" href={`tel:${contactInfo.phone}`}>
                {contactInfo.phoneDisplay}
              </a>
            </CardContent>
          </Card>
          <Card className="premium-card">
            <CardContent className="p-5">
              <MailIcon className="size-5 text-signal-yellow" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-warm-concrete">Email</p>
              <a className="mt-2 block break-all text-xl font-semibold text-ivory" href={`mailto:${contactInfo.email}`}>
                {contactInfo.email}
              </a>
            </CardContent>
          </Card>
          <Card className="premium-card">
            <CardContent className="p-5">
              <MapPinIcon className="size-5 text-signal-yellow" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-warm-concrete">Adresă</p>
              <p className="mt-2 text-xl font-semibold text-ivory">{contactInfo.address}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="section-padding">
        <div className="premium-container grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Zone</p>
            <h2 className="mt-2 text-3xl font-semibold text-ivory">București și Ilfov</h2>
            <p className="muted-industrial-text mt-4 text-sm leading-6">
              Transportul și deplasarea se confirmă în funcție de utilaj, locație și distanță, conform condițiilor din paginile sursă.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <span key={area} className="rounded-md border premium-border bg-white/[0.03] px-3 py-2 text-sm text-muted-foreground">
                  {area}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-card rounded-lg p-5 md:p-7">
            <h3 className="text-2xl font-semibold text-ivory">Trimite cererea rapid</h3>
            <p className="muted-industrial-text mt-3 text-sm leading-6">
              Include înălțimea de lucru, locația, data, durata, interior/exterior și orice obstacole de acces.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/oferta">Cere ofertă</Link>
              </Button>
              <Button asChild variant="outline" className="border-white/15 bg-white/5">
                <a href={whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircleIcon />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
