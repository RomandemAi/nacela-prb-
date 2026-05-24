"use client"

import Link from "next/link"
import { BotIcon, FileTextIcon, MessageCircleIcon, PhoneCallIcon } from "lucide-react"

import { AssistantPanel } from "@/components/assistant/assistant-panel"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { contactInfo } from "@/lib/data/site-content"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

const whatsappHref = buildWhatsAppUrl(
  "Bună ziua, doresc o ofertă pentru închiriere nacelă. Disponibilitatea se confirmă telefonic."
)

export function MobileBottomBar() {
  return (
    <Dialog>
      <nav className="mobile-sticky-safe fixed inset-x-0 bottom-0 z-50 border-t premium-border bg-carbon/92 px-2 pt-2 shadow-[0_-18px_45px_rgba(0,0,0,0.36)] backdrop-blur-xl md:hidden" aria-label="Acțiuni rapide mobile">
        <div className="grid grid-cols-4 gap-1">
          <a className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-md px-2 py-1 text-xs text-warm-concrete transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href={`tel:${contactInfo.phone}`} aria-label={`Sună la ${contactInfo.phoneDisplay}`}>
            <PhoneCallIcon className="size-4" />
            Sună
          </a>
          <a className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-md px-2 py-1 text-xs text-warm-concrete transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Scrie pe WhatsApp">
            <MessageCircleIcon className="size-4" />
            WhatsApp
          </a>
          <Link className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-md bg-signal-yellow px-2 py-1 text-xs font-semibold text-carbon shadow-lg shadow-signal-yellow/10 transition hover:bg-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href="/oferta" aria-label="Cere ofertă">
            <FileTextIcon className="size-4" />
            Ofertă
          </Link>
          <DialogTrigger asChild>
            <button className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-md px-2 py-1 text-xs text-warm-concrete transition hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" type="button" aria-label="Deschide asistentul">
              <BotIcon className="size-4" />
              Asistent
            </button>
          </DialogTrigger>
        </div>
      </nav>
      <DialogContent className="premium-border bg-card text-ivory sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Asistent pentru selecție nacelă</DialogTitle>
          <DialogDescription>
            Ghid rapid pentru alegerea utilajului. Disponibilitatea se confirmă telefonic.
          </DialogDescription>
        </DialogHeader>
        <AssistantPanel />
      </DialogContent>
    </Dialog>
  )
}
