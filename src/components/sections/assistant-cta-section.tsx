import { BotIcon } from "lucide-react"

import { AssistantLauncher } from "@/components/assistant/assistant-launcher"

export function AssistantCtaSection() {
  return (
    <section className="section-padding border-b premium-border bg-background">
      <div className="premium-container">
        <div className="glass-card flex flex-col gap-5 rounded-lg p-5 md:flex-row md:items-center md:justify-between md:p-7">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">
            <BotIcon className="size-4" />
            Asistent selecție
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-ivory">Nu știi ce nacelă îți trebuie?</h2>
          <p className="muted-industrial-text mt-3 text-sm leading-6">
            Pornește de la înălțime, teren, interior/exterior și durată. Asistentul nu confirmă disponibilitate live și nu stabilește preț final.
          </p>
        </div>
        <AssistantLauncher mode="inline" />
        </div>
      </div>
    </section>
  )
}
