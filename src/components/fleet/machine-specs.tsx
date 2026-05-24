import type { Machine } from "@/lib/types"

export function MachineSpecs({ machine, compact = false }: { machine: Machine; compact?: boolean }) {
  const verifiedSpecs = machine.specs.filter((spec) => spec.value)
  const specs = compact ? verifiedSpecs.slice(0, 3) : verifiedSpecs

  if (specs.length === 0) {
    return null
  }

  return (
    <dl className="grid grid-cols-2 gap-3">
      {specs.map((spec) => (
        <div key={spec.label} className="rounded-md border premium-border bg-white/[0.035] p-3">
          <dt className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{spec.label}</dt>
          <dd className="spec-number mt-1 text-sm">{spec.value}</dd>
        </div>
      ))}
    </dl>
  )
}
