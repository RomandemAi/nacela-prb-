"use client"

import { useMemo, useState } from "react"
import { CalendarDaysIcon, MessageCircleIcon } from "lucide-react"

import { buildQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function QuickRentalSelector() {
  const [machineType, setMachineType] = useState("Nu știu încă")
  const [height, setHeight] = useState("12 m")
  const [environment, setEnvironment] = useState("Exterior")
  const [location, setLocation] = useState("București")

  const whatsappHref = useMemo(
    () =>
      buildWhatsAppUrl(
        buildQuoteMessage({
          machineType,
          height,
          environment,
          location,
          duration: "de confirmat",
        })
      ),
    [environment, height, location, machineType]
  )

  return (
    <section className="border-b premium-border bg-graphite/70 py-5">
      <div className="premium-container">
        <Card className="glass-card rounded-lg">
          <CardContent className="grid gap-3 p-3 md:grid-cols-[1.15fr_1fr_0.85fr_0.95fr_0.75fr]">
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-warm-concrete">
                <CalendarDaysIcon className="size-3.5" />
                Ce utilaj îți trebuie?
              </p>
              <p className="muted-industrial-text text-sm">Trimite datele minime pentru o confirmare telefonică.</p>
            </div>
            <Select value={machineType} onValueChange={setMachineType}>
              <SelectTrigger className="min-h-10 w-full bg-background/70">
                <SelectValue placeholder="Tip utilaj" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Nu știu încă">Nu știu încă</SelectItem>
                <SelectItem value="Nacelă PRB pe autoșasiu">PRB pe autoșasiu</SelectItem>
                <SelectItem value="Nacelă cu braț articulat">Braț articulat</SelectItem>
                <SelectItem value="Nacelă foarfecă">Foarfecă</SelectItem>
              </SelectContent>
            </Select>
            <Select value={height} onValueChange={setHeight}>
              <SelectTrigger className="min-h-10 w-full bg-background/70">
                <SelectValue placeholder="Înălțime" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sub 8 m">sub 8 m</SelectItem>
                <SelectItem value="12 m">12 m</SelectItem>
                <SelectItem value="16 m">16 m</SelectItem>
                <SelectItem value="18-21 m">18-21 m</SelectItem>
                <SelectItem value="peste 21 m">peste 21 m</SelectItem>
              </SelectContent>
            </Select>
            <Select value={environment} onValueChange={setEnvironment}>
              <SelectTrigger className="min-h-10 w-full bg-background/70">
                <SelectValue placeholder="Mediu" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Exterior">Exterior</SelectItem>
                <SelectItem value="Interior">Interior</SelectItem>
                <SelectItem value="Interior și exterior">Interior și exterior</SelectItem>
              </SelectContent>
            </Select>
            <Input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="min-h-10 bg-background/70"
              aria-label="Locație lucrare"
            />
            <Button asChild className="h-10 md:col-start-5">
              <a href={whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircleIcon />
                Trimite
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
