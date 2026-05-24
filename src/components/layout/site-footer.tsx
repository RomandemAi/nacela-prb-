import Link from "next/link"

import { contactInfo, navItems, serviceAreas, servicePages } from "@/lib/data/site-content"

export function SiteFooter() {
  return (
    <footer className="border-t premium-border bg-carbon">
      <div className="romanian-accent-line h-px opacity-45" />
      <div className="premium-container grid gap-8 py-10 md:grid-cols-[1.15fr_0.75fr_0.8fr_0.8fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-md border border-signal-yellow/40 bg-graphite text-sm font-black text-signal-yellow">
              PRB
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ivory">Nacela PRB</p>
              <p className="text-sm text-warm-concrete">Închirieri pentru lucru la înălțime</p>
            </div>
          </div>
          <p className="muted-industrial-text max-w-md text-sm leading-6">
            Website demo premium, construit pe conținutul clientului. Disponibilitatea și oferta finală se confirmă telefonic.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-warm-concrete">Navigație</p>
          <div className="grid gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="muted-industrial-text text-sm transition hover:text-ivory">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-warm-concrete">Servicii</p>
          <div className="grid gap-2">
            {servicePages.map((service) => (
              <Link key={service.href} href={service.href} className="muted-industrial-text text-sm transition hover:text-ivory">
                {service.shortTitle}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-warm-concrete">Contact</p>
          <div className="grid gap-2 text-sm">
            <a className="muted-industrial-text transition hover:text-ivory" href={`tel:${contactInfo.phone}`}>
              {contactInfo.phoneDisplay}
            </a>
            <a className="muted-industrial-text transition hover:text-ivory" href={`mailto:${contactInfo.email}`}>
              {contactInfo.email}
            </a>
            <p className="muted-industrial-text">{contactInfo.address}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {serviceAreas.map((area, index) => (
                <span key={area} className="premium-border rounded-md border bg-white/[0.03] px-2 py-1 text-xs text-muted-foreground">
                  <span className={index % 2 === 0 ? "text-romanian-blue" : "text-signal-yellow"}>• </span>
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
