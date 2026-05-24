"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, MessageCircleIcon, PhoneCallIcon } from "lucide-react"

import { contactInfo, navItems } from "@/lib/data/site-content"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const quickMessage = buildWhatsAppUrl(
  "Bună ziua, doresc să verific disponibilitatea pentru închiriere nacelă. Disponibilitatea se confirmă telefonic."
)

export function SiteHeader() {
  const pathname = usePathname()

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/"
    }

    return href.startsWith("/#") ? false : pathname.startsWith(href)
  }

  const standardNavItems = navItems.filter((item) => !item.cta)

  return (
    <header className="sticky top-0 z-40 border-b premium-border bg-carbon/86 shadow-lg shadow-black/20 backdrop-blur-xl">
      <div className="romanian-accent-line h-0.5 opacity-70" />
      <div className="premium-container flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="Nacela PRB - acasă">
          <span className="grid size-9 shrink-0 place-items-center rounded-md border border-signal-yellow/35 bg-graphite text-sm font-black text-signal-yellow shadow-inner shadow-white/5">
            PRB
          </span>
          <span className="min-w-0 leading-none">
            <span className="block text-sm font-semibold uppercase tracking-[0.18em] text-ivory">
              Nacela
            </span>
            <span className="block truncate text-xs text-warm-concrete">platforme la înălțime</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Navigație principală">
          {standardNavItems.map((item) => (
            <Button
              key={item.href}
              asChild
              variant="ghost"
              className={
                isActive(item.href)
                  ? "bg-white/[0.06] text-ivory"
                  : "text-warm-concrete hover:text-ivory"
              }
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="outline" className="border-white/15 bg-white/[0.04] text-warm-concrete hover:text-ivory">
            <a href={`tel:${contactInfo.phone}`} aria-label={`Sună la ${contactInfo.phoneDisplay}`}>
              <PhoneCallIcon />
              {contactInfo.phoneDisplay}
            </a>
          </Button>
          <Button asChild className="shadow-lg shadow-signal-yellow/10">
            <Link href="/oferta">
              Cere ofertă
            </Link>
          </Button>
          <Button asChild variant="secondary" className="bg-white/[0.06] text-ivory hover:bg-white/[0.1]">
            <a href={quickMessage} target="_blank" rel="noreferrer" aria-label="Scrie pe WhatsApp">
              <MessageCircleIcon />
              WhatsApp
            </a>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="border-white/15 bg-white/5 md:hidden"
              aria-label="Deschide meniul"
            >
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="premium-border bg-carbon text-ivory">
            <SheetHeader>
              <SheetTitle className="text-left text-ivory">Nacela PRB</SheetTitle>
              <SheetDescription className="text-left">
                Închirieri nacele pentru lucrări industriale și urbane.
              </SheetDescription>
            </SheetHeader>
            <div className="mt-6 grid gap-2 px-4">
              {navItems.map((item) => (
                <SheetClose key={item.href} asChild>
                  <Button asChild variant="ghost" className="h-10 justify-start text-base">
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                </SheetClose>
              ))}
              <Separator className="my-3 bg-white/10" />
              <Button asChild>
                <Link href="/oferta">
                  Cere ofertă
                </Link>
              </Button>
              <Button asChild variant="secondary" className="bg-white/[0.06] text-ivory">
                <a href={quickMessage} target="_blank" rel="noreferrer" aria-label="Scrie pe WhatsApp">
                  <MessageCircleIcon />
                  WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" className="border-white/15 bg-white/5">
                <a href={`tel:${contactInfo.phone}`} aria-label={`Sună la ${contactInfo.phoneDisplay}`}>
                  <PhoneCallIcon />
                  Sună acum
                </a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
