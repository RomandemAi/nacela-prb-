import { QuoteWizard } from "@/components/quote/quote-wizard"

export const metadata = {
  title: "Ofertă rapidă | Nacela PRB",
}

export default function QuotePage() {
  return (
    <section className="section-padding">
      <div className="premium-container grid gap-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-yellow">Ofertă</p>
          <h1 className="mt-2 text-4xl font-semibold text-ivory">Trimite o cerere de ofertă</h1>
          <p className="muted-industrial-text mt-4 text-sm leading-6">
            Fără calcul automat de preț. Oferta finală se confirmă telefonic în funcție de utilaj, durată, locație și disponibilitate.
          </p>
        </div>
        <QuoteWizard />
      </div>
    </section>
  )
}
