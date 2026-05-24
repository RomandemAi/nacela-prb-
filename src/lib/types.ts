export type AvailabilityStatus = "call_to_confirm"

export type MachineCategory =
  | "nacela-prb-autosasiu"
  | "nacela-brat-articulat"
  | "nacela-foarfeca"
  | "cilindru-compactor"
  | "aeroterma"

export type VerifiedField = {
  label: string
  value: string | null
}

export type PriceLine = {
  label: string
  value: string
}

export type PriceSection = {
  title: string
  sourceUrl: string
  sourceLabel: string
  lines: PriceLine[]
  notes: string[]
}

export type Machine = {
  slug: string
  name: string
  category: MachineCategory
  categoryLabel: string
  sourceUrl: string
  sourceLabel: string
  isVerified: boolean
  verifiedFields: string[]
  availabilityStatus: AvailabilityStatus
  availabilityLabel: string
  availabilityNote: string
  image: string | null
  sourceImageUrl?: string | null
  imageCredit?: string | null
  imageAlt: string
  summary: string
  knownHeight: string | null
  specs: VerifiedField[]
  priceLines: PriceLine[]
  priceNotes: string[]
  detail: string[]
}

export type ServicePage = {
  slug: string
  title: string
  shortTitle: string
  href: string
  sourceUrl: string
  sourceLabel: string
  description: string
  image: string | null
  imageAlt: string
  bullets: string[]
}

export type NavItem = {
  href: string
  label: string
  cta?: boolean
}

export type ContactInfo = {
  phone: string
  phoneDisplay: string
  whatsappNumber: string
  email: string
  address: string
  sourceUrl: string
}

export type TrustClaim = {
  title: string
  description: string
  sourceUrl: string
}

export type QuoteDraft = {
  machineType: string
  height: string
  location: string
  duration: string
  startDate: string
  environment: string
  notes: string
}
