import { ClockIcon, MapPinIcon, PhoneCallIcon } from "lucide-react"

const items = [
  { icon: PhoneCallIcon, label: "Disponibilitatea se confirmă telefonic" },
  { icon: ClockIcon, label: "Oferta finală depinde de durată și aplicație" },
  { icon: MapPinIcon, label: "București și Ilfov, cu transport conform ofertei" },
]

export function AvailabilityStrip() {
  return (
    <section id="disponibilitate" className="border-y premium-border bg-graphite py-3 text-ivory">
      <div className="premium-container grid gap-2 text-sm font-semibold md:grid-cols-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-2 text-warm-concrete">
            <item.icon className="size-4 text-signal-yellow" />
            {item.label}
          </div>
        ))}
      </div>
    </section>
  )
}
