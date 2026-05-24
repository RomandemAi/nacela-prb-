import { MachineFilters } from "@/components/fleet/machine-filters"
import { PageHero } from "@/components/sections/page-hero"
import { machines } from "@/lib/data/machines"

export const metadata = {
  title: "Flotă | Nacela PRB",
}

export default function FleetPage() {
  return (
    <>
      <PageHero
        eyebrow="Flotă"
        title="Utilaje și produse listate din sursa clientului"
        description="Afișăm doar date confirmate: nume, categorii, înălțimi, lățimi sau prețuri acolo unde sunt prezente în paginile sursă. Disponibilitatea se confirmă telefonic."
      />
      <section className="section-padding">
        <div className="premium-container">
          <MachineFilters machines={machines} />
        </div>
      </section>
    </>
  )
}
