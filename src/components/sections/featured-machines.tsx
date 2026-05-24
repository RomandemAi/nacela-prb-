import { getFeaturedMachines } from "@/lib/data/machines"
import { MachineCard } from "@/components/fleet/machine-card"

export function FeaturedMachines() {
  const featuredMachines = getFeaturedMachines()

  return (
    <section className="section-padding border-b premium-border bg-graphite/70">
      <div className="premium-container">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Flotă sursă</p>
          <h2 className="mt-2 text-3xl font-semibold text-ivory">Utilaje cu date verificate din sursa clientului</h2>
          <p className="muted-industrial-text mt-3 text-sm">Disponibilitatea se confirmă telefonic.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featuredMachines.map((machine) => (
            <MachineCard key={machine.slug} machine={machine} />
          ))}
        </div>
      </div>
    </section>
  )
}
