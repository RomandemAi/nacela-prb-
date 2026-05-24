import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { SourceImage } from "@/components/media/source-image"
import { Card, CardContent } from "@/components/ui/card"
import { homepageServices } from "@/lib/data/site-content"

export function FleetCategories() {
  return (
    <section className="section-padding border-b premium-border bg-background">
      <div className="premium-container">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Servicii principale</p>
          <h2 className="mt-2 text-3xl font-semibold text-ivory">Trei direcții clare pentru lucrări la înălțime</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {homepageServices.map((service) => (
            <Card key={service.slug} className="premium-card overflow-hidden">
              <SourceImage src={service.image} alt={service.imageAlt} className="h-44 rounded-none border-x-0 border-t-0" />
              <CardContent className="relative flex min-h-56 flex-col justify-between p-5">
                <span className="romanian-accent-line absolute inset-x-0 top-0 h-px opacity-45" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-warm-concrete">
                    {service.shortTitle}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-ivory">{service.title}</h3>
                  <p className="muted-industrial-text mt-3 text-sm leading-6">{service.description}</p>
                </div>
                <Link href={service.href} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-signal-yellow">
                  Vezi serviciul
                  <ArrowUpRightIcon className="size-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
