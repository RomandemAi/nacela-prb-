"use client"

import { useMemo, useState } from "react"
import { MessageCircleIcon } from "lucide-react"

import type { QuoteDraft } from "@/lib/types"
import { buildQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp"
import { QuoteSummary } from "@/components/quote/quote-summary"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const initialDraft: QuoteDraft = {
  machineType: "Nu știu încă",
  height: "de confirmat",
  location: "București",
  duration: "de confirmat",
  startDate: "",
  environment: "Exterior",
  notes: "",
}

export function QuoteWizard() {
  const [draft, setDraft] = useState<QuoteDraft>(initialDraft)

  const whatsappHref = useMemo(
    () => buildWhatsAppUrl(buildQuoteMessage(draft)),
    [draft]
  )

  function updateDraft<Key extends keyof QuoteDraft>(key: Key, value: QuoteDraft[Key]) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  return (
    <Card className="premium-card">
      <CardHeader>
        <CardTitle>Cerere ofertă</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-3 sm:grid-cols-2">
          <Select value={draft.machineType} onValueChange={(value) => updateDraft("machineType", value)}>
            <SelectTrigger className="min-h-10 w-full bg-background/70">
              <SelectValue placeholder="Tip utilaj" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Nu știu încă">Nu știu încă</SelectItem>
              <SelectItem value="Nacelă PRB pe autoșasiu">Nacelă PRB pe autoșasiu</SelectItem>
              <SelectItem value="Nacelă cu braț articulat">Nacelă cu braț articulat</SelectItem>
              <SelectItem value="Nacelă foarfecă">Nacelă foarfecă</SelectItem>
              <SelectItem value="Cilindru compactor">Cilindru compactor</SelectItem>
              <SelectItem value="Aerotermă profesională">Aerotermă profesională</SelectItem>
            </SelectContent>
          </Select>
          <Input value={draft.height} onChange={(event) => updateDraft("height", event.target.value)} className="min-h-10 bg-background/70" aria-label="Înălțime de lucru" />
          <Input value={draft.location} onChange={(event) => updateDraft("location", event.target.value)} className="min-h-10 bg-background/70" aria-label="Locație" />
          <Input value={draft.duration} onChange={(event) => updateDraft("duration", event.target.value)} className="min-h-10 bg-background/70" aria-label="Durată" />
          <Input type="date" value={draft.startDate} onChange={(event) => updateDraft("startDate", event.target.value)} className="min-h-10 bg-background/70" aria-label="Data de start" />
          <Select value={draft.environment} onValueChange={(value) => updateDraft("environment", value)}>
            <SelectTrigger className="min-h-10 w-full bg-background/70">
              <SelectValue placeholder="Interior/exterior" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Exterior">Exterior</SelectItem>
              <SelectItem value="Interior">Interior</SelectItem>
              <SelectItem value="Interior și exterior">Interior și exterior</SelectItem>
            </SelectContent>
          </Select>
          <Textarea value={draft.notes} onChange={(event) => updateDraft("notes", event.target.value)} className="min-h-28 bg-background/70 sm:col-span-2" placeholder="Acces în locație, teren, obstacole, program de lucru..." />
        </div>
        <div className="grid gap-4">
          <QuoteSummary draft={draft} />
          <Button asChild className="h-10">
            <a href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircleIcon />
              Trimite pe WhatsApp
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
