import { rentalSteps } from "@/lib/data/site-content"

export function HowItWorks() {
  return (
    <section id="cum-functioneaza" className="section-padding border-b premium-border bg-background">
      <div className="premium-container">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Proces</p>
          <h2 className="mt-2 text-3xl font-semibold text-ivory">Cum funcționează</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {rentalSteps.map((step, index) => (
            <div key={step.title} className="premium-card p-5">
              <span className="spec-number text-sm text-signal-yellow">0{index + 1}</span>
              <h3 className="mt-4 text-xl font-semibold text-ivory">{step.title}</h3>
              <p className="muted-industrial-text mt-3 text-sm leading-6">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
