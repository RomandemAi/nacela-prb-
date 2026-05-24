import type { ReactNode } from "react"

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  children?: ReactNode
}) {
  return (
    <section className="border-b premium-border bg-carbon py-10 sm:py-14">
      <div className="premium-container">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">{eyebrow}</p>
          <h1 className="mt-3 text-balance text-4xl font-semibold leading-tight text-ivory sm:text-5xl">{title}</h1>
          <p className="muted-industrial-text mt-4 text-base leading-7">{description}</p>
        </div>
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  )
}
