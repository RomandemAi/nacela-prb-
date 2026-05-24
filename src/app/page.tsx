import { FinalCta } from "@/components/sections/final-cta"
import { FleetCategories } from "@/components/sections/fleet-categories"
import { HeroSection } from "@/components/sections/hero-section"
import { HowItWorks } from "@/components/sections/how-it-works"
import { QuickRentalSelector } from "@/components/sections/quick-rental-selector"
import { TrustSection } from "@/components/sections/trust-section"

export default function Home() {
  return (
    <>
      <HeroSection />
      <QuickRentalSelector />
      <FleetCategories />
      <HowItWorks />
      <TrustSection />
      <FinalCta />
    </>
  )
}
