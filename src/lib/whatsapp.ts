import type { QuoteDraft } from "@/lib/types"
import { contactInfo } from "@/lib/data/site-content"

const WHATSAPP_NUMBER = contactInfo.whatsappNumber

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function buildQuoteMessage(draft: Partial<QuoteDraft>) {
  const lines = [
    "Bună ziua, doresc o ofertă pentru închiriere nacelă.",
    draft.machineType ? `Tip utilaj: ${draft.machineType}` : undefined,
    draft.height ? `Înălțime lucru: ${draft.height}` : undefined,
    draft.location ? `Locație: ${draft.location}` : undefined,
    draft.duration ? `Durată: ${draft.duration}` : undefined,
    draft.startDate ? `Data start: ${draft.startDate}` : undefined,
    draft.environment ? `Interior/exterior: ${draft.environment}` : undefined,
    draft.notes ? `Detalii: ${draft.notes}` : undefined,
    "Disponibilitatea se confirmă telefonic.",
    "Oferta finală se confirmă telefonic în funcție de utilaj, durată, locație și disponibilitate.",
  ].filter(Boolean)

  return lines.join("\n")
}
