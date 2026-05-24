import type { QuoteDraft } from "@/lib/types"

const labels: Record<keyof QuoteDraft, string> = {
  machineType: "Tip utilaj",
  height: "Înălțime",
  location: "Locație",
  duration: "Durată",
  startDate: "Start",
  environment: "Mediu",
  notes: "Detalii",
}

export function QuoteSummary({ draft }: { draft: QuoteDraft }) {
  return (
    <div className="glass-card rounded-lg p-4">
      <p className="mb-4 text-sm font-semibold text-ivory">Estimare cerere</p>
      <dl className="grid gap-3">
        {(Object.keys(labels) as Array<keyof QuoteDraft>).map((key) => (
          <div key={key} className="grid grid-cols-[110px_1fr] gap-3 text-sm">
            <dt className="text-muted-foreground">{labels[key]}</dt>
            <dd className={key === "height" || key === "duration" ? "spec-number" : "text-ivory"}>
              {draft[key] || "Necompletat"}
            </dd>
          </div>
        ))}
      </dl>
      <p className="muted-industrial-text mt-4 border-t premium-border pt-4 text-xs leading-5">
        Oferta finală se confirmă telefonic în funcție de utilaj, durată, locație și disponibilitate.
      </p>
    </div>
  )
}
